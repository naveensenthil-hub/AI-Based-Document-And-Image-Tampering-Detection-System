import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';

const Auth = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const handleAuth = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate network request
        setTimeout(() => {
            setIsLoading(false);
            if (isLogin) {
                onLogin();
            } else {
                setIsLogin(true);
            }
        }, 1500);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0f172a',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: '"Inter", sans-serif'
        }}>
            {/* Elegant Background Blobs */}
            <motion.div 
                animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                    x: [0, 50, 0]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: 'absolute', top: '10%', left: '20%', width: '40vw', height: '40vw',
                    background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(60px)', zIndex: 0
                }}
            />
            <motion.div 
                animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.2, 0.4, 0.2],
                    y: [0, -50, 0]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: 'absolute', bottom: '10%', right: '20%', width: '35vw', height: '35vw',
                    background: 'radial-gradient(circle, rgba(14,165,233,0.4) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(60px)', zIndex: 0
                }}
            />

            <div style={{ zIndex: 10, width: '100%', maxWidth: '420px', padding: '20px' }}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={isLogin ? "login" : "register"}
                        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{
                            background: 'rgba(30, 41, 59, 0.6)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '24px',
                            padding: '40px',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                        }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <div style={{ 
                                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                                width: '56px', height: '56px', borderRadius: '16px',
                                background: 'linear-gradient(135deg, #6366f1, #0ea5e9)',
                                marginBottom: '16px', boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.5)'
                            }}>
                                <ShieldCheck color="#fff" size={28} />
                            </div>
                            <h1 style={{ color: '#f8fafc', fontSize: '24px', fontWeight: 700, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>
                                {isLogin ? 'Welcome back' : 'Create an account'}
                            </h1>
                            <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>
                                {isLogin ? 'Enter your details to access your dashboard.' : 'Sign up to start securing your data.'}
                            </p>
                        </div>

                        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {!isLogin && (
                                <div style={{ position: 'relative' }}>
                                    <User size={18} color="#64748b" style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)' }} />
                                    <input 
                                        type="text" 
                                        placeholder="Full Name" 
                                        required 
                                        style={{
                                            width: '100%', padding: '14px 16px 14px 44px', boxSizing: 'border-box',
                                            background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.05)',
                                            borderRadius: '12px', color: '#f8fafc', fontSize: '14px',
                                            outline: 'none', transition: 'all 0.2s'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.05)'}
                                    />
                                </div>
                            )}

                            <div style={{ position: 'relative' }}>
                                <Mail size={18} color="#64748b" style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)' }} />
                                <input 
                                    type="email" 
                                    placeholder="Email Address" 
                                    required 
                                    style={{
                                        width: '100%', padding: '14px 16px 14px 44px', boxSizing: 'border-box',
                                        background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.05)',
                                        borderRadius: '12px', color: '#f8fafc', fontSize: '14px',
                                        outline: 'none', transition: 'all 0.2s'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.05)'}
                                />
                            </div>

                            <div style={{ position: 'relative' }}>
                                <Lock size={18} color="#64748b" style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)' }} />
                                <input 
                                    type="password" 
                                    placeholder="Password" 
                                    required 
                                    style={{
                                        width: '100%', padding: '14px 16px 14px 44px', boxSizing: 'border-box',
                                        background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.05)',
                                        borderRadius: '12px', color: '#f8fafc', fontSize: '14px',
                                        outline: 'none', transition: 'all 0.2s'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.05)'}
                                />
                            </div>

                            {isLogin && (
                                <div style={{ textAlign: 'right', marginTop: '-4px', marginBottom: '8px' }}>
                                    <a href="#" style={{ color: '#818cf8', fontSize: '12px', textDecoration: 'none', fontWeight: 500 }}>Forgot password?</a>
                                </div>
                            )}

                            <button 
                                type="submit" 
                                disabled={isLoading}
                                style={{
                                    width: '100%', padding: '14px', borderRadius: '12px',
                                    background: 'linear-gradient(135deg, #6366f1, #0ea5e9)',
                                    color: '#ffffff', fontSize: '15px', fontWeight: 600,
                                    border: 'none', cursor: isLoading ? 'default' : 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    boxShadow: '0 10px 20px -10px rgba(99, 102, 241, 0.5)',
                                    opacity: isLoading ? 0.8 : 1
                                }}
                                onMouseEnter={(e) => { if(!isLoading) e.currentTarget.style.transform = 'translateY(-2px)' }}
                                onMouseLeave={(e) => { if(!isLoading) e.currentTarget.style.transform = 'translateY(0)' }}
                            >
                                {isLoading ? (
                                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} style={{ display: 'flex' }}>
                                        <Loader2 size={18} />
                                    </motion.div>
                                ) : (
                                    <>
                                        {isLogin ? 'Sign In' : 'Create Account'}
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div style={{ textAlign: 'center', marginTop: '24px' }}>
                            <span style={{ color: '#64748b', fontSize: '14px' }}>
                                {isLogin ? "Don't have an account? " : "Already have an account? "}
                            </span>
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                style={{ 
                                    background: 'none', border: 'none', color: '#e0e7ff', 
                                    cursor: 'pointer', fontWeight: 600, fontSize: '14px',
                                    padding: '0 4px'
                                }}
                            >
                                {isLogin ? "Sign up" : "Sign in"}
                            </button>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Auth;
