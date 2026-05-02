const { useState, useRef } = React;

const Activity = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
);
const UploadCloud = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><polyline points="16 16 12 12 8 16"></polyline><line x1="12" y1="12" x2="12" y2="21"></line><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"></path><polyline points="16 16 12 12 8 16"></polyline></svg>
);
const X = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const CheckCircle = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const AlertCircle = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
);
const User = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);
const Home = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);
const HistoryIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);
const Info = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
);
const Mail = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
);
const ChevronDown = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="6 9 12 15 18 9"></polyline></svg>
);
const ShieldAlert = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
);
const ShieldCheck = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
);
const ImageIcon = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
);
const FilePlus = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
);
const Users = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);
const Brain = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path></svg>
);
const ArrowRight = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
);
const TargetIcon = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
);
const DatabaseIcon = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
);
const MessageCircle = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
);
const SendIcon = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
);
const MapPin = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);
const Phone = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
);
const ContactBubbleIcon = ({ size = 64, ...props }) => (
  <div style={{position: 'relative', width: size, height: size, flexShrink: 0}} {...props}>
     <svg xmlns="http://www.w3.org/2000/svg" width={size*0.9} height={size*0.9} viewBox="0 0 24 24" fill="none" stroke="#2c5a52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
     <div style={{position: 'absolute', bottom: '0', right: '0', color: '#f5c6bb'}}>
        <svg xmlns="http://www.w3.org/2000/svg" width={size*0.6} height={size*0.6} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
     </div>
  </div>
);
const MonitorSearchIcon = ({ size = 64, ...props }) => (
  <div style={{position: 'relative', width: size, height: size, flexShrink: 0}} {...props}>
     <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2c5a52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" fill="#fff"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
     <div style={{position: 'absolute', top: '35%', left: '50%', transform: 'translate(-50%, -50%)', color: '#db7a60'}}>
        <svg xmlns="http://www.w3.org/2000/svg" width={size*0.4} height={size*0.4} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
     </div>
     <div style={{position: 'absolute', bottom: '15%', right: '-5%', background: '#fff', borderRadius: '50%', padding: '2px', border: '1.5px solid #2c5a52', color: '#7ebc72'}}>
         <CheckCircle size={size*0.3} />
     </div>
  </div>
);

const tonesInfo = {
    "Type I": { color: "var(--tone-1)", name: "Tone I", desc: "Pale white skin tone with very little melanin." },
    "Type II": { color: "var(--tone-2)", name: "Tone II", desc: "Fair skin tone with light melanin." },
    "Type III": { color: "var(--tone-3)", name: "Tone III", desc: "Light brown skin tone with moderate melanin." },
    "Type IV": { color: "var(--tone-4)", name: "Tone IV (Brown)", desc: "Brown skin tone with moderate melanin." },
    "Type V": { color: "var(--tone-5)", name: "Tone V", desc: "Dark brown skin tone with rich melanin." },
    "Type VI": { color: "var(--tone-6)", name: "Tone VI", desc: "Deeply pigmented dark brown to black skin tone." }
};



function App() {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard'); // Start on dashboard
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    
    // Dashboard Stats State
    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('skinApp_history');
        return saved ? JSON.parse(saved) : [];
    });
    const [stats, setStats] = useState(() => {
        const saved = localStorage.getItem('skinApp_stats');
        return saved ? JSON.parse(saved) : {
            total: 0,
            noDisease: 0,
            disease: 0
        };
    });

    // Auth State
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        const saved = localStorage.getItem('skinApp_auth');
        return saved ? JSON.parse(saved) : false;
    });
    const [authMode, setAuthMode] = useState('signin'); // 'signin', 'signup', 'verify'
    const [authCode, setAuthCode] = useState('');
    const [userProfile, setUserProfile] = useState(() => {
        const saved = localStorage.getItem('skinApp_profile');
        return saved ? JSON.parse(saved) : {
            name: 'Guest User',
            email: 'guest@example.com',
            role: 'Medical Professional',
            avatar: null
        };
    });
    const [editProfileData, setEditProfileData] = useState(userProfile);

    // Persistence Hooks
    React.useEffect(() => {
        localStorage.setItem('skinApp_history', JSON.stringify(history));
    }, [history]);

    React.useEffect(() => {
        localStorage.setItem('skinApp_stats', JSON.stringify(stats));
    }, [stats]);

    React.useEffect(() => {
        localStorage.setItem('skinApp_auth', JSON.stringify(isAuthenticated));
    }, [isAuthenticated]);

    React.useEffect(() => {
        localStorage.setItem('skinApp_profile', JSON.stringify(userProfile));
    }, [userProfile]);
    // Auth Handlers
    const handleAuthSubmit = (e) => {
        e.preventDefault();
        setAuthMode('verify');
        alert("A 6-digit verification code has been sent to your email!");
    };

    const handleVerifySubmit = (e) => {
        e.preventDefault();
        if (authCode.length >= 4) {
            setIsAuthenticated(true);
            setActiveTab('dashboard');
            setEditProfileData(userProfile);
            setAuthMode('signin'); // Reset for next time
            setAuthCode('');
        } else {
            alert("Please enter a valid verification code.");
        }
    };

    const handleProfileUpdate = (e) => {
        e.preventDefault();
        setUserProfile(editProfileData);
        alert("Profile updated successfully!");
    };

    const fileInputRef = useRef(null);

    const handleFile = (selectedFile) => {
        if (selectedFile && selectedFile.type.startsWith('image/')) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setError(null);
            setResult(null);
        } else {
            setError('Please upload a valid image file (JPEG, PNG).');
        }
    };

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFile(e.dataTransfer.files[0]);
    };
    const handleClear = () => {
        setFile(null); setPreview(null); setResult(null); setError(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleAnalyze = async () => {
        if (!file) return;
        setLoading(true); setError(null);

        try {
            const formData = new FormData();
            formData.append('image', file);
            const response = await fetch('https://touhidfrost-skin-disease-api.hf.space/predict', { method: 'POST', body: formData });
            if (!response.ok) throw new Error('API server unreachable.');
            const data = await response.json();
            
            const isBenign = data.diagnosis.includes("Benign");
            const newEntry = {
                id: history.length + 1,
                image: preview,
                result: isBenign ? "No Disease Detected" : data.diagnosis,
                tone: (data.tone || "Type I").replace("Type ", ""),
                confidence: (data.confidence * 100).toFixed(0) + "%",
                date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            };
            
            setHistory([newEntry, ...history]);
            setStats(prev => ({
                total: prev.total + 1,
                noDisease: isBenign ? prev.noDisease + 1 : prev.noDisease,
                disease: !isBenign ? prev.disease + 1 : prev.disease
            }));

            setResult({
                tone: data.tone || "Type I",
                diagnosis: data.diagnosis,
                confidence: data.confidence,
                heatmap_url: data.heatmap_url
            });
        } catch (err) {
            setError(`Prediction failed: ${err.message}`);
        }
        setLoading(false);
    };

    const getToneInfo = (t) => tonesInfo[t] || tonesInfo["Type III"];

    const diseasePct = stats.total > 0 ? (stats.disease / stats.total) * 100 : 0;
    const noDiseasePct = stats.total > 0 ? (stats.noDisease / stats.total) * 100 : 0;
    const uniqueTonesCount = new Set(history.map(h => h.tone)).size;

    if (!isAuthenticated) {
        return (
            <div className="auth-container">
                <div className="auth-box">
                    <div className="auth-logo">
                        <Activity size={48} />
                    </div>
                    <h2 className="auth-title">Skin Disease Detection</h2>
                    
                    {authMode === 'verify' ? (
                        <>
                            <p className="auth-subtitle">
                                Enter the verification code sent to <br/><strong>{userProfile.email}</strong>
                            </p>
                            <form className="auth-form" onSubmit={handleVerifySubmit}>
                                <div className="form-group">
                                    <label>Verification Code</label>
                                    <input type="text" placeholder="e.g. 123456" className="form-input" required 
                                        value={authCode} onChange={(e) => setAuthCode(e.target.value)} 
                                        style={{letterSpacing: '4px', textAlign: 'center', fontSize: '1.2rem', fontWeight: 'bold'}} />
                                </div>
                                <button type="submit" className="auth-btn">
                                    Verify & Proceed
                                </button>
                            </form>
                            <div className="auth-switch">
                                <span onClick={() => setAuthMode('signin')}>Back to Sign In</span>
                            </div>
                        </>
                    ) : (
                        <>
                            <p className="auth-subtitle">
                                {authMode === 'signin' ? 'Sign in to access your dashboard' : 'Create an account to get started'}
                            </p>
                            <form className="auth-form" onSubmit={handleAuthSubmit}>
                                {authMode === 'signup' && (
                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input type="text" placeholder="Enter your name" className="form-input" required 
                                            onChange={(e) => setUserProfile({...userProfile, name: e.target.value})} />
                                    </div>
                                )}
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" placeholder="Enter your email" className="form-input" required 
                                        onChange={(e) => setUserProfile({...userProfile, email: e.target.value})} />
                                </div>
                                <div className="form-group">
                                    <label>Password</label>
                                    <input type="password" placeholder="Enter your password" className="form-input" required />
                                </div>
                                <button type="submit" className="auth-btn">
                                    {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
                                </button>
                            </form>
                            
                            <div className="auth-switch">
                                {authMode === 'signin' ? (
                                    <>Don't have an account? <span onClick={() => setAuthMode('signup')}>Sign Up</span></>
                                ) : (
                                    <>Already have an account? <span onClick={() => setAuthMode('signin')}>Sign In</span></>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div className="logo-container">
                    <div className="logo-icon"><Activity size={32} /></div>
                    <div className="logo-text">Skin Disease<br/>Detection</div>
                </div>
                <nav className="menu">
                    <button className={`menu-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><Home size={20}/> Dashboard</button>
                    <button className={`menu-item ${activeTab === 'upload' ? 'active' : ''}`} onClick={() => setActiveTab('upload')}><UploadCloud size={20}/> Upload Image</button>
                    <button className={`menu-item ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}><HistoryIcon size={20}/> History</button>
                    <button className={`menu-item ${activeTab === 'about' ? 'active' : ''}`} onClick={() => setActiveTab('about')}><Info size={20}/> About Project</button>
                    <button className={`menu-item ${activeTab === 'contact' ? 'active' : ''}`} onClick={() => setActiveTab('contact')}><Mail size={20}/> Contact</button>
                </nav>
                <svg className="sidebar-wave" viewBox="0 0 1440 320">
                    <path fill="#f5c6bb" fillOpacity="1" d="M0,256L48,229.3C96,203,192,149,288,149.3C384,149,480,203,576,213.3C672,224,768,192,864,165.3C960,139,1056,117,1152,133.3C1248,149,1344,203,1392,229.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                    <path fill="#fae1d4" fillOpacity="0.5" d="M0,192L48,202.7C96,213,192,235,288,234.7C384,235,480,213,576,197.3C672,181,768,171,864,186.7C960,203,1056,245,1152,256C1248,267,1344,245,1392,234.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </aside>

            <main className="main-content-area">
                <header className="top-header">
                    <h2>
                        {activeTab === 'dashboard' ? 'Dashboard' : 
                         activeTab === 'about' ? 'About Project' :
                         activeTab === 'history' ? 'History' :
                         activeTab === 'contact' ? 'Contact Us' :
                         activeTab === 'profile' ? 'My Profile' :
                         'Skin Disease Detection across Skin Tones'}
                    </h2>
                    <div className="user-profile" onClick={() => { setActiveTab('profile'); setEditProfileData(userProfile); }} style={{cursor: 'pointer'}}>
                        {userProfile.avatar ? (
                            <img src={userProfile.avatar} alt="User" style={{width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover'}} />
                        ) : (
                            <User size={28}/>
                        )}
                        {userProfile.name.split(' ')[0]} <ChevronDown size={16}/>
                    </div>
                </header>

                {activeTab === 'dashboard' && (
                    <div className="dashboard-view">
                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-icon green"><ImageIcon size={24}/></div>
                                <div className="stat-info">
                                    <h4>Total Analyses</h4>
                                    <div className="stat-value">{stats.total}</div>
                                    <div className="stat-sub">Images analyzed</div>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon blue"><CheckCircle size={24}/></div>
                                <div className="stat-info">
                                    <h4>No Disease Detected</h4>
                                    <div className="stat-value">{stats.noDisease}</div>
                                    <div className="stat-sub">{stats.total > 0 ? ((stats.noDisease/stats.total)*100).toFixed(2) : '0.00'}% of total</div>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon yellow"><FilePlus size={24}/></div>
                                <div className="stat-info">
                                    <h4>Disease Detected</h4>
                                    <div className="stat-value">{stats.disease}</div>
                                    <div className="stat-sub">{stats.total > 0 ? ((stats.disease/stats.total)*100).toFixed(2) : '0.00'}% of total</div>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon purple"><Users size={24}/></div>
                                <div className="stat-info">
                                    <h4>Skin Tones Scanned</h4>
                                    <div className="stat-value">{uniqueTonesCount}</div>
                                    <div className="stat-sub">{uniqueTonesCount > 0 ? `Out of 6 tones` : 'None yet'}</div>
                                </div>
                            </div>
                        </div>

                        <div className="dashboard-content">
                            <div className="dashboard-panel">
                                <h3 className="dashboard-panel-title">Recent Analyses</h3>
                                {history.length === 0 ? (
                                    <div style={{textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0'}}>No analyses performed yet. Navigate to Upload Image to start.</div>
                                ) : (
                                    <>
                                        <div className="table-wrapper">
                                            <table className="recent-table">
                                                <thead>
                                                    <tr>
                                                        <th>#</th>
                                                        <th>Image</th>
                                                        <th>Result</th>
                                                        <th>Detected Tone</th>
                                                        <th>Confidence</th>
                                                        <th>Date & Time</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {history.slice(0, 5).map((row, idx) => (
                                                        <tr key={idx}>
                                                            <td>{row.id}</td>
                                                            <td><img src={row.image} className="table-img" alt="Skin"/></td>
                                                            <td>{row.result}</td>
                                                            <td>
                                                                <div className="tone-badge-table">
                                                                    <div className="tone-dot" style={{background: getToneInfo('Type '+row.tone).color}}></div>
                                                                    {row.tone}
                                                                </div>
                                                            </td>
                                                            <td className={parseInt(row.confidence) > 85 ? 'conf-green' : 'conf-red'}>{row.confidence}</td>
                                                            <td>
                                                                <div style={{fontSize:'0.8rem'}}>{row.date}</div>
                                                                <div style={{fontSize:'0.75rem', color:'var(--text-muted)'}}>{row.time}</div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                        <div style={{textAlign:'center', marginTop:'1.5rem'}}>
                                            <button className="view-all-btn" onClick={() => setActiveTab('history')}>View All History <ArrowRight size={16}/></button>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="right-col-panels">
                                <div className="dashboard-panel" style={{marginBottom:'1.5rem'}}>
                                    <h3 className="dashboard-panel-title">Analyses Overview</h3>
                                    <div className="overview-chart-wrap">
                                        <svg viewBox="0 0 36 36" className="donut-chart" style={{ width: '140px', height: '140px' }}>
                                            {stats.total === 0 ? (
                                                <path className="donut-empty" stroke="#e0e0e0" strokeWidth="4.5" fill="none"
                                                      strokeDasharray="100, 100"
                                                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                            ) : (
                                                <>
                                                    <path className="donut-red" stroke="var(--danger-color)" strokeWidth="4.5" fill="none"
                                                          strokeDasharray={`${diseasePct}, 100`}
                                                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                                    <path className="donut-green" stroke="var(--success-color)" strokeWidth="4.5" fill="none"
                                                          strokeDasharray={`${noDiseasePct}, 100`}
                                                          strokeDashoffset={`-${diseasePct}`}
                                                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                                </>
                                            )}
                                            <text x="18" y="17" textAnchor="middle" style={{fontSize:'0.45rem', fontWeight:'bold', fontFamily:'Times New Roman'}}>{stats.total}</text>
                                            <text x="18" y="21" textAnchor="middle" style={{fontSize:'0.25rem', fill:'var(--text-muted)'}}>Total</text>
                                        </svg>
                                        <div className="chart-legend">
                                            <div className="legend-item">
                                                <div className="legend-dot" style={{background: 'var(--success-color)'}}></div>
                                                <div>
                                                    <div className="legend-title">No Disease Detected</div>
                                                    <div className="legend-sub">{stats.noDisease} ({stats.total > 0 ? ((stats.noDisease/stats.total)*100).toFixed(2) : '0.00'}%)</div>
                                                </div>
                                            </div>
                                            <div className="legend-item">
                                                <div className="legend-dot" style={{background: 'var(--danger-color)'}}></div>
                                                <div>
                                                    <div className="legend-title">Disease Detected</div>
                                                    <div className="legend-sub">{stats.disease} ({stats.total > 0 ? ((stats.disease/stats.total)*100).toFixed(2) : '0.00'}%)</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="dashboard-panel">
                                    <h3 className="dashboard-panel-title">About The Model</h3>
                                    <div className="about-model-box">
                                        <div className="brain-icon-wrap"><Brain size={24}/></div>
                                        <div className="about-text">
                                            Our AI model is trained on 6 different skin tones to ensure fair and accurate disease detection across diverse skin types.
                                        </div>
                                    </div>
                                    <div style={{textAlign:'center'}}>
                                        <button className="btn-outline">Learn More</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'upload' && (
                    <>
                        <div className="welcome-text">
                            <p>Welcome!<br/>Upload a skin image and get AI driven analysis.</p>
                        </div>

                        <div className="dashboard-cards">
                            {/* Left Card */}
                            <div className="panel-card">
                                <h3 className="panel-title">INPUT IMAGE</h3>
                                
                                {!preview ? (
                                    <div className={`upload-box ${isDragging?'active':''}`}
                                        onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
                                        onClick={() => { if (fileInputRef.current) fileInputRef.current.click(); }}>
                                        <UploadCloud size={48} />
                                        <p>Click to upload<br/>or drag and drop</p>
                                        <small>JPG, PNG (Max. 10MB)</small>
                                        <input type="file" className="file-input" ref={fileInputRef} onChange={(e) => handleFile(e.target.files[0])} accept="image/*" />
                                    </div>
                                ) : (
                                    <>
                                    <div className="preview-container">
                                        <img src={preview} alt="Upload" className="preview-image" />
                                        <button className="remove-btn" onClick={handleClear}><X size={16}/></button>
                                    </div>
                                    <button className="analyze-btn" onClick={handleAnalyze} disabled={loading}>
                                        {loading ? "Analyzing..." : "Analyze Image"}
                                    </button>
                                    {error && <p style={{color:'red', fontSize:'0.85rem', marginBottom:'1rem'}}>{error}</p>}
                                    </>
                                )}

                                <div className="tone-scale-title">SKIN TONE SCALE</div>
                                <div className="tone-circles">
                                    {["I", "II", "III", "IV", "V", "VI"].map((num, i) => (
                                        <div className="tone-circle-wrapper" key={num}>
                                            <div className="tone-circle" style={{background: `var(--tone-${i+1})`}}></div>
                                            <div className="tone-label">{num}</div>
                                        </div>
                                    ))}
                                </div>

                                <div className="note-box">
                                    <div className="note-title"><AlertCircle size={18}/> Note</div>
                                    <div className="note-text">The model is trained on 6 skin tones to ensure fair and accurate predictions.</div>
                                </div>
                            </div>

                            {/* Right Card */}
                            <div className="panel-card">
                                <h3 className="panel-title">ANALYSIS RESULT</h3>
                                
                                {result ? (
                                    <>
                                        <div className={`status-box ${result.diagnosis.includes("Benign") ? "success" : "danger"}`}>
                                            {result.diagnosis.includes("Benign") ? <CheckCircle size={28}/> : <ShieldAlert size={28}/>}
                                            {result.diagnosis.includes("Benign") ? "No Disease Detected" : result.diagnosis}
                                        </div>

                                        <div className="tone-conf-section">
                                            <div className="tone-col">
                                                <div className="col-title">Detected Tone</div>
                                                <div className="detected-tone-display">
                                                    <div className="detected-tone-circle" style={{background: getToneInfo(result.tone).color}}></div>
                                                    <div className="detected-tone-text">
                                                        {getToneInfo(result.tone).name}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="conf-col">
                                                <div className="col-title">Confidence</div>
                                                <svg viewBox="0 0 36 36" className="circular-chart">
                                                    <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                                    <path className="circle" strokeDasharray={`${(result.confidence*100).toFixed(0)}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                                    <text x="18" y="20.35" className="percentage">{(result.confidence*100).toFixed(0)}%</text>
                                                </svg>
                                            </div>
                                        </div>

                                        {result.heatmap_url && (
                                            <div className="heatmap-box">
                                                <div className="heatmap-title">AI Activation Heatmap (Grad-CAM)</div>
                                                <img src={result.heatmap_url} alt="Heatmap" className="heatmap-img" />
                                                <div className="heatmap-desc">Highlights the specific regions the model analyzed.</div>
                                            </div>
                                        )}

                                        <div className="about-tone-box">
                                            <div className="about-tone-title">About Detected Tone</div>
                                            <div className="about-tone-text">
                                                {getToneInfo(result.tone).name} - {getToneInfo(result.tone).desc}
                                            </div>
                                        </div>

                                        <div className="disclaimer-box">
                                            <div className="disclaimer-title"><ShieldCheck size={18}/> Disclaimer</div>
                                            <div className="disclaimer-text">This tool is for educational purposes only and not a substitute for professional medical advice.</div>
                                        </div>
                                    </>
                                ) : (
                                    <div style={{display:'flex', alignItems:'center', justifyContent:'center', height:'100%', color:'var(--text-muted)'}}>
                                        Submit an image to view analysis results.
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'history' && (
                    <div className="dashboard-panel" style={{margin: '1.5rem'}}>
                        <h3 className="dashboard-panel-title">Full Analysis History</h3>
                        {history.length === 0 ? (
                            <div style={{textAlign: 'center', color: 'var(--text-muted)', padding: '3rem 0'}}>
                                <HistoryIcon size={48} style={{opacity: 0.3, marginBottom: '1rem'}} />
                                <p>No history available.</p>
                                <p>Navigate to "Upload Image" to perform your first prediction.</p>
                            </div>
                        ) : (
                            <div className="table-wrapper">
                                <table className="recent-table">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Image</th>
                                            <th>Result</th>
                                            <th>Detected Tone</th>
                                            <th>Confidence</th>
                                            <th>Date & Time</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {history.map((row, idx) => (
                                            <tr key={idx}>
                                                <td>{row.id}</td>
                                                <td><img src={row.image} className="table-img" alt="Skin"/></td>
                                                <td>{row.result}</td>
                                                <td>
                                                    <div className="tone-badge-table">
                                                        <div className="tone-dot" style={{background: getToneInfo('Type '+row.tone).color}}></div>
                                                        {row.tone}
                                                    </div>
                                                </td>
                                                <td className={parseInt(row.confidence) > 85 ? 'conf-green' : 'conf-red'}>{row.confidence}</td>
                                                <td>
                                                    <div style={{fontSize:'0.8rem'}}>{row.date}</div>
                                                    <div style={{fontSize:'0.75rem', color:'var(--text-muted)'}}>{row.time}</div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'about' && (
                    <div className="about-view">
                        <div className="about-hero">
                            <MonitorSearchIcon size={120} />
                            <div className="about-hero-text">
                                Skin Disease Detection is an AI-powered system designed to detect skin diseases across six different skin tones. Our goal is to build an inclusive, accurate, and fair diagnostic support tool for diverse populations.
                            </div>
                        </div>

                        <div className="features-grid">
                            <div className="feature-col">
                                <div className="feature-icon-wrapper icon-green">
                                    <TargetIcon size={32}/>
                                </div>
                                <div className="feature-title title-green">Objective</div>
                                <div className="feature-desc">To develop an accurate and inclusive model that detects skin diseases across six Fitzpatrick skin tone types.</div>
                            </div>
                            <div className="feature-col">
                                <div className="feature-icon-wrapper icon-blue">
                                    <DatabaseIcon size={32}/>
                                </div>
                                <div className="feature-title title-blue">Dataset</div>
                                <div className="feature-desc">A balanced dataset containing images from six skin tones (Type I to VI) with diverse skin conditions.</div>
                            </div>
                            <div className="feature-col">
                                <div className="feature-icon-wrapper icon-orange">
                                    <Brain size={32}/>
                                </div>
                                <div className="feature-title title-orange">AI Model</div>
                                <div className="feature-desc">Deep learning model trained using state-of-the-art techniques for skin disease classification.</div>
                            </div>
                            <div className="feature-col">
                                <div className="feature-icon-wrapper icon-purple">
                                    <ShieldCheck size={32}/>
                                </div>
                                <div className="feature-title title-purple">Our Commitment</div>
                                <div className="feature-desc">We are committed to fairness, inclusivity, and building AI solutions that empower better healthcare for all.</div>
                            </div>
                        </div>

                        <div className="about-bottom-grid">
                            <div className="about-panel">
                                <h3 className="about-panel-title">Skin Tone Scale Used</h3>
                                <div className="tone-circles" style={{justifyContent: 'flex-start', gap: '1.25rem', marginBottom: '1.5rem'}}>
                                    {["I", "II", "III", "IV", "V", "VI"].map((num, i) => (
                                        <div className="tone-circle-wrapper" key={num}>
                                            <div className="tone-circle" style={{background: `var(--tone-${i+1})`, width: '40px', height: '40px'}}></div>
                                            <div className="tone-label" style={{fontFamily: 'Times New Roman', fontWeight: 'bold'}}>{num}</div>
                                        </div>
                                    ))}
                                </div>
                                <p style={{fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.5'}}>
                                    We use the Fitzpatrick scale (Type I to VI) to represent the six skin tones considered in our model training and evaluation.
                                </p>
                            </div>

                            <div className="about-panel">
                                <h3 className="about-panel-title">Project Use Cases</h3>
                                <div className="usecase-list">
                                    <div className="usecase-item">
                                        <CheckCircle size={18} color="#4caf50" style={{flexShrink:0}}/>
                                        Assist dermatologists in early and accurate diagnosis.
                                    </div>
                                    <div className="usecase-item">
                                        <CheckCircle size={18} color="#4caf50" style={{flexShrink:0}}/>
                                        Support teledermatology and remote healthcare solutions.
                                    </div>
                                    <div className="usecase-item">
                                        <CheckCircle size={18} color="#4caf50" style={{flexShrink:0}}/>
                                        Promote inclusive AI in healthcare for diverse populations.
                                    </div>
                                    <div className="usecase-item">
                                        <CheckCircle size={18} color="#4caf50" style={{flexShrink:0}}/>
                                        Enable continuous learning and improvement with more data.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'contact' && (
                    <div className="contact-view">
                        <div className="about-hero" style={{marginBottom: '1.5rem'}}>
                            <ContactBubbleIcon size={100} />
                            <div className="about-hero-text">
                                <h2 style={{color: 'var(--primary-color)', marginBottom: '0.5rem', fontFamily: 'Times New Roman, serif'}}>We'd Love to Hear from You!</h2>
                                Have questions, feedback, or collaboration ideas?<br/>
                                Reach out to us — we're here to help.
                            </div>
                        </div>

                        <div className="contact-grid">
                            <div className="about-panel">
                                <h3 className="about-panel-title">Send a Message</h3>
                                <div className="contact-form">
                                    <div className="form-group">
                                        <label>Your Name</label>
                                        <input type="text" placeholder="Enter your name" className="form-input" />
                                    </div>
                                    <div className="form-group">
                                        <label>Email Address</label>
                                        <input type="email" placeholder="Enter your email" className="form-input" />
                                    </div>
                                    <div className="form-group">
                                        <label>Subject</label>
                                        <input type="text" placeholder="Enter subject" className="form-input" />
                                    </div>
                                    <div className="form-group">
                                        <label>Message</label>
                                        <textarea placeholder="Type your message here..." className="form-textarea"></textarea>
                                    </div>
                                    <button className="btn-primary" style={{width: '100%', display: 'flex', justifyContent: 'center', gap: '0.5rem'}}>
                                        <SendIcon size={18} /> Send Message
                                    </button>
                                </div>
                            </div>

                            <div className="about-panel">
                                <h3 className="about-panel-title">Get in Touch</h3>
                                <p style={{fontSize: '0.95rem', color: 'var(--text-main)', marginBottom: '2rem', lineHeight: '1.5'}}>
                                    We are the developers behind Skin Disease Detection.<br/>
                                    Feel free to contact us directly.
                                </p>

                                <div className="dev-profile">
                                    <div className="dev-avatar" style={{background: '#d0f0c0', overflow: 'hidden'}}>
                                        <img src="touhid.jpg" alt="Touhid" style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
                                    </div>
                                    <div className="dev-info">
                                        <h4>Md. Touhiduzzaman Touhid</h4>
                                        <div className="dev-role">Developer | ID: 222-15-6172</div>
                                        <div className="dev-contact"><Mail size={14}/> touhid15-6172@s.diu.edu.bd</div>
                                        <div className="dev-contact"><Phone size={14}/> 01733988172</div>
                                    </div>
                                </div>

                                <div className="dev-profile">
                                    <div className="dev-avatar" style={{background: '#fce4ec', overflow: 'hidden'}}>
                                        <img src="faria.jpg" alt="Faria" style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
                                    </div>
                                    <div className="dev-info">
                                        <h4>Faria Hossain</h4>
                                        <div className="dev-role">Developer | ID: 222-15-6226</div>
                                        <div className="dev-contact"><Mail size={14}/> hossain15-6266@s.diu.edu.bd</div>
                                        <div className="dev-contact"><Phone size={14}/> 01757258969</div>
                                    </div>
                                </div>

                                <div className="contact-bottom-info">
                                    <div className="c-info-item">
                                        <MapPin size={16}/> 
                                        <span>Dept of CSE, Daffodil International University</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="profile-view">
                        <div className="profile-card">
                            <div className="profile-header">
                                <div className="profile-avatar-large" style={{overflow: 'hidden', background: editProfileData.avatar ? '#fff' : '#e8f5e9'}}>
                                    {editProfileData.avatar ? (
                                        <img src={editProfileData.avatar} alt="Avatar" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                                    ) : (
                                        <User size={40} />
                                    )}
                                </div>
                                <div className="profile-info">
                                    <h3>{userProfile.name}</h3>
                                    <p>{userProfile.role}</p>
                                    <label style={{display: 'inline-block', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '500'}}>
                                        <div style={{display: 'flex', alignItems: 'center', gap: '0.25rem'}}><UploadCloud size={14}/> Change Profile Photo</div>
                                        <input type="file" style={{display: 'none'}} accept="image/*" onChange={(e) => {
                                            if (e.target.files[0]) {
                                                const url = URL.createObjectURL(e.target.files[0]);
                                                setEditProfileData({...editProfileData, avatar: url});
                                            }
                                        }} />
                                    </label>
                                </div>
                            </div>

                            <form className="contact-form" onSubmit={handleProfileUpdate}>
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" className="form-input" value={editProfileData.name} onChange={(e) => setEditProfileData({...editProfileData, name: e.target.value})} required />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" className="form-input" value={editProfileData.email} onChange={(e) => setEditProfileData({...editProfileData, email: e.target.value})} required />
                                </div>
                                <div className="form-group">
                                    <label>Professional Role</label>
                                    <input type="text" className="form-input" value={editProfileData.role} onChange={(e) => setEditProfileData({...editProfileData, role: e.target.value})} required />
                                </div>
                                
                                <div className="profile-actions">
                                    <button type="button" className="btn-outline" onClick={() => setIsAuthenticated(false)}>Log Out</button>
                                    <button type="submit" className="btn-primary">Save Changes</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {activeTab !== 'dashboard' && activeTab !== 'upload' && activeTab !== 'history' && activeTab !== 'about' && activeTab !== 'contact' && activeTab !== 'profile' && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
                        <Activity size={64} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                        <h2 style={{ fontFamily: 'Times New Roman, serif', fontSize: '1.5rem', fontWeight: 'normal' }}>
                            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Module Coming Soon
                        </h2>
                        <p style={{ marginTop: '0.5rem' }}>This feature is currently under development.</p>
                    </div>
                )}

                <footer className="footer">
                    © 2026 Skin Disease Detection | All rights reserved
                </footer>
            </main>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
