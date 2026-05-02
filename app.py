import os
import io
import torch
import torch.nn as nn
from torchvision import transforms, models
from PIL import Image
from flask import Flask, request, jsonify
from flask_cors import CORS
import cv2
import numpy as np
import base64

app = Flask(__name__)
CORS(app)

# ===============================
# CONFIG
# ===============================
NUM_CLASSES = 3
MODEL_WEIGHTS_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'disease_model_with_globalsw.pth')
USE_GLOBAL = True # Set to True if global model stream is used

device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')

# ===============================
# MODEL DEFINITION
# ===============================
class GlobalFeatureExtractor(nn.Module):
    def __init__(self, resnet_model):
        super().__init__()
        self.backbone = nn.Sequential(*list(resnet_model.children())[:-1])
    def forward(self, x):
        x = self.backbone(x)
        return torch.flatten(x, 1)

class DiseaseFeatureExtractor(nn.Module):
    def __init__(self, resnet_model):
        super().__init__()
        self.backbone = nn.Sequential(*list(resnet_model.children())[:-1])
    def forward(self, x):
        x = self.backbone(x)
        return torch.flatten(x, 1)

class CombinedModel(nn.Module):
    def __init__(self, disease_ext, classifier, global_ext=None):
        super().__init__()
        self.disease_ext = disease_ext
        self.global_ext = global_ext
        self.classifier = classifier
    def forward(self, x):
        disease_feat = self.disease_ext(x)
        if self.global_ext:
            global_feat = self.global_ext(x)
            feat = torch.cat([disease_feat, global_feat], dim=1)
        else:
            feat = disease_feat
        return self.classifier(feat)

def build_model():
    disease_resnet = models.resnet50(weights=None)
    disease_extractor = DiseaseFeatureExtractor(disease_resnet)
    disease_feat_dim = 2048

    global_extractor = None
    global_feat_dim = 0
    if USE_GLOBAL:
        g_resnet = models.resnet50(weights=None)
        global_extractor = GlobalFeatureExtractor(g_resnet)
        global_feat_dim = 2048

    combined_in = disease_feat_dim + global_feat_dim
    classifier = nn.Sequential(
        nn.Linear(combined_in, 1024), nn.ReLU(), nn.Dropout(0.3),
        nn.Linear(1024, 512), nn.ReLU(), nn.Dropout(0.2),
        nn.Linear(512, NUM_CLASSES)
    )

    model = CombinedModel(disease_extractor, classifier, global_extractor)
    return model

model = build_model()
if os.path.exists(MODEL_WEIGHTS_PATH):
    # Load weights
    try:
        model.load_state_dict(torch.load(MODEL_WEIGHTS_PATH, map_location=device), strict=False)
        print(f"Loaded weights from {MODEL_WEIGHTS_PATH}")
    except Exception as e:
        print(f"Could not load weights cleanly: {e}")
else:
    print(f"Warning: {MODEL_WEIGHTS_PATH} not found. Running with random weights.")

model = model.to(device)
model.eval()

# ===============================
# TRANSFORMS
# ===============================
inference_tf = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

# ===============================
# GRAD-CAM IMPLEMENTATION
# ===============================
class GradCam:
    def __init__(self, model, target_layer):
        self.model = model
        self.target_layer = target_layer
        self.gradients = None
        self.activations = None
        
        # Remove any existing hooks to prevent duplicate hook registrations
        self._remove_hooks()
        
        self.act_hook = self.target_layer.register_forward_hook(self.save_activation)
        self.grad_hook = self.target_layer.register_full_backward_hook(self.save_gradient)

    def _remove_hooks(self):
        if hasattr(self, 'act_hook'): self.act_hook.remove()
        if hasattr(self, 'grad_hook'): self.grad_hook.remove()

    def save_activation(self, module, input, output):
        self.activations = output

    def save_gradient(self, module, grad_input, grad_output):
        self.gradients = grad_output[0]

    def __call__(self, x, class_idx=None):
        self.model.eval()
        # Enable gradients for the input if needed, though typically we just need it for the model parameters
        output = self.model(x)
        if class_idx is None: 
            class_idx = torch.argmax(output, 1)
        
        self.model.zero_grad()
        one_hot = torch.zeros_like(output)
        one_hot[0][class_idx] = 1
        output.backward(gradient=one_hot, retain_graph=True)
        
        pooled_gradients = torch.mean(self.gradients, dim=[0, 2, 3])
        activation = self.activations[0]
        for i in range(activation.shape[0]):
            activation[i, :, :] *= pooled_gradients[i]
            
        heatmap = torch.mean(activation, dim=0).cpu().detach().numpy()
        heatmap = np.maximum(heatmap, 0)
        if np.max(heatmap) != 0: 
            heatmap /= np.max(heatmap)
        return heatmap

def generate_heatmap_base64(img_tensor, heatmap):
    mean = np.array([0.485, 0.456, 0.406])
    std = np.array([0.229, 0.224, 0.225])
    
    img = img_tensor.permute(1, 2, 0).cpu().numpy()
    img = std * img + mean
    img = np.clip(img, 0, 1)
    img = (img * 255).astype(np.uint8)
    img = cv2.cvtColor(img, cv2.COLOR_RGB2BGR)
    
    heatmap = cv2.resize(heatmap, (img.shape[1], img.shape[0]))
    heatmap = np.uint8(255 * heatmap)
    heatmap = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)
    
    superimposed_img = heatmap * 0.4 + img
    superimposed_img = np.clip(superimposed_img, 0, 255).astype(np.uint8)
    
    # Encode to base64
    _, buffer = cv2.imencode('.jpg', superimposed_img)
    heatmap_base64 = base64.b64encode(buffer).decode('utf-8')
    return f"data:image/jpeg;base64,{heatmap_base64}"

# ===============================
# API ENDPOINT
# ===============================
@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image provided'}), 400
        
    file = request.files['image']
    try:
        img = Image.open(file.stream).convert('RGB')
        img_tensor = inference_tf(img)
        img_batch = img_tensor.unsqueeze(0).to(device)
        
        # Enable grad calculation for GradCAM
        with torch.set_grad_enabled(True):
            img_batch.requires_grad_()
            output = model(img_batch)
            probs = torch.softmax(output, dim=1)
            confidence, pred_idx = torch.max(probs, 1)
            
            # Use layer requested by user: model.disease_ext.backbone[-2][-1]
            target_layer = model.disease_ext.backbone[-2][-1]
            grad_cam = GradCam(model, target_layer)
            heatmap = grad_cam(img_batch, pred_idx.item())
            
        heatmap_url = generate_heatmap_base64(img_tensor, heatmap)
        
        # 0: Benign, 1: Malignant, 2: Non-Neoplastic
        diseases_map = [
            "Nevus (Benign)", 
            "Melanoma (Malignant)", 
            "Seborrheic Keratosis (Non-Neoplastic)"
        ]
        disease = diseases_map[pred_idx.item() % len(diseases_map)]
        
        # Estimate Skin Tone from the image luminance
        img_np = img_tensor.cpu().numpy()
        std = np.array([0.229, 0.224, 0.225])
        mean = np.array([0.485, 0.456, 0.406])
        mean_color = np.mean(img_np, axis=(1, 2)) * std + mean
        luminance = 0.299 * mean_color[0] + 0.587 * mean_color[1] + 0.114 * mean_color[2]
        
        if luminance > 0.70: tone = "Type I"
        elif luminance > 0.60: tone = "Type II"
        elif luminance > 0.50: tone = "Type III"
        elif luminance > 0.40: tone = "Type IV"
        elif luminance > 0.30: tone = "Type V"
        else: tone = "Type VI"
        
        return jsonify({
            'tone': tone,
            'diagnosis': disease,
            'confidence': float(confidence.item()),
            'heatmap_url': heatmap_url
        })
        
    except Exception as e:
        print(f"Error during prediction: {e}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
