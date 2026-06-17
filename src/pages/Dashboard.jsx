import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, RefreshCcw, AlignLeft, MapPin, Globe, LogOut } from 'lucide-react';

const Dashboard = ({ onLogout }) => {
    const [showMismatchInfo, setShowMismatchInfo] = useState(false);

    return (
        <div className="flex-col gap-4">
            <div className="flex-row justify-between mb-4">
                <div>
                    <h1 className="text-gradient">TamperDetect AI</h1>
                    <p className="subtitle">System Status: Active & Monitoring</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{
                        width: 40, height: 40, borderRadius: 20,
                        background: 'rgba(0, 240, 255, 0.1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: '1px solid var(--border-glow)'
                    }}>
                        <ShieldAlert size={20} color="var(--accent-blue)" />
                    </div>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onLogout}
                        style={{
                            width: 40, height: 40, borderRadius: 20,
                            background: 'rgba(255, 0, 60, 0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: '1px solid rgba(255, 0, 60, 0.3)',
                            cursor: 'pointer'
                        }}
                        title="Disconnect Node Uplink"
                    >
                        <LogOut size={16} color="var(--accent-red)" />
                    </motion.div>
                </div>
            </div>

            <div className="glass-panel stat-card" style={{ background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.05) 0%, rgba(112, 0, 255, 0.05) 100%)' }}>
                <span className="subtitle" style={{ color: 'white' }}>Total Documents Analysed</span>
                <div className="flex-row justify-between">
                    <span className="stat-value text-gradient">14,239</span>
                    <span className="badge badge-success">+12% THIS WEEK</span>
                </div>
            </div>

            <h3 className="mt-4">Detection Modules</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowMismatchInfo(!showMismatchInfo)}
                    className="glass-panel stat-card"
                    style={{ cursor: 'pointer', borderLeft: showMismatchInfo ? '2px solid var(--accent-orange)' : '2px solid var(--accent-blue)' }}
                >
                    <div className="flex-row justify-between" style={{ width: '100%' }}>
                        <AlignLeft size={24} color="var(--accent-purple)" />
                    </div>
                    <span className="subtitle" style={{ fontSize: 12 }}>Semantic Mismatch</span>
                    <span className="badge badge-warning" style={{ alignSelf: 'flex-start' }}>2 FLAGS</span>
                </motion.div>

                <div className="glass-panel stat-card" style={{ borderLeft: '2px solid var(--accent-green)' }}>
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                    >
                        <RefreshCcw size={24} color="var(--accent-green)" />
                    </motion.div>
                    <span className="subtitle" style={{ fontSize: 12 }}>Continual Learning</span>
                    <span className="badge badge-success" style={{ alignSelf: 'flex-start' }}>ACTIVE ACFL</span>
                </div>
            </div>

            <AnimatePresence>
                {showMismatchInfo && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ overflow: 'hidden' }}
                    >
                        <div className="glass-panel flex-col gap-3" style={{ background: 'rgba(255, 170, 0, 0.05)', border: '1px solid rgba(255, 170, 0, 0.3)' }}>
                            <h4 style={{ color: 'var(--accent-orange)', fontSize: 14 }}>Mismatch Document Traces</h4>

                            <div className="flex-col gap-3">
                                <div style={{ background: 'rgba(0,0,0,0.4)', padding: 12, borderRadius: 8 }}>
                                    <div className="flex-row justify-between mb-2">
                                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-blue)' }}>DOC-883A</span>
                                        <span className="badge badge-danger" style={{ fontSize: 9 }}>MATCH: 32%</span>
                                    </div>
                                    <div className="flex-col gap-2" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                                        <div className="flex-row gap-2"><Globe size={14} color="var(--accent-orange)" /> <span>IP: 192.168.45.102 (Blocked)</span></div>
                                        <div className="flex-row gap-2"><MapPin size={14} color="var(--accent-purple)" /> <span>Location: New York, US Server</span></div>
                                    </div>
                                </div>

                                <div style={{ background: 'rgba(0,0,0,0.4)', padding: 12, borderRadius: 8 }}>
                                    <div className="flex-row justify-between mb-2">
                                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-blue)' }}>DOC-019L</span>
                                        <span className="badge badge-danger" style={{ fontSize: 9 }}>MATCH: 14%</span>
                                    </div>
                                    <div className="flex-col gap-2" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                                        <div className="flex-row gap-2"><Globe size={14} color="var(--accent-orange)" /> <span>IP: 10.0.2.14 (Attacker Node)</span></div>
                                        <div className="flex-row gap-2"><MapPin size={14} color="var(--accent-purple)" /> <span>Location: Frankfurt, DE Server</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="glass-panel mt-4 flex-col gap-3">
                <div className="flex-row justify-between">
                    <h3>Recent Alerts</h3>
                    <span style={{ fontSize: 12, color: 'var(--accent-blue)', cursor: 'pointer', textTransform: 'uppercase', fontWeight: 600 }}>View All</span>
                </div>

                {[
                    { id: 'DOC-9021', type: 'Financial Fraud Intent', conf: '98%', time: '2m ago', color: 'var(--accent-red)' },
                    { id: 'IMG-334', type: 'Signature Forgery', conf: '91%', time: '1h ago', color: 'var(--accent-red)' }
                ].map((alert, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            padding: '12px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '12px',
                            borderLeft: `3px solid ${alert.color}`,
                            border: '1px solid var(--border-light)'
                        }}
                    >
                        <div>
                            <p style={{ fontSize: 14, fontWeight: 600, letterSpacing: '0.5px' }}>{alert.id}</p>
                            <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{alert.type}</p>
                        </div>
                        <div className="flex-col" style={{ alignItems: 'flex-end', gap: 4 }}>
                            <span className="badge badge-danger">{alert.conf}</span>
                            <span style={{ fontSize: 10, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{alert.time}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
