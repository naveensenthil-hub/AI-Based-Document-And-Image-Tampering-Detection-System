import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldBan, GitMerge, Fingerprint, Search, Info } from 'lucide-react';

const Network = () => {
    const [searchIp, setSearchIp] = useState('');
    const [searchResult, setSearchResult] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = () => {
        if (!searchIp) return;
        setHasSearched(true);
        const recentIPs = JSON.parse(localStorage.getItem('tracedIPs') || '{}');
        if (recentIPs[searchIp]) {
            setSearchResult({ ip: searchIp, ...recentIPs[searchIp] });
        } else {
            setSearchResult(null);
        }
    };

    return (
        <div className="flex-col gap-4">
            <div className="flex-row justify-between mb-2">
                <h2>Correlation Network</h2>
                <div className="badge badge-success">GMDFC Active</div>
            </div>
            <p className="subtitle">Cross-Document Graph clustering & Self-Learning Adaptation.</p>

            <div className="glass-panel mt-4 flex-col gap-3">
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Search size={18} color="var(--accent-blue)" /> IP Intelligence Lookup
                </h4>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <input 
                        type="text" 
                        placeholder="Paste IP Address (e.g. 192.168.1.1)" 
                        value={searchIp}
                        onChange={(e) => setSearchIp(e.target.value)}
                        style={{ 
                            flex: 1, 
                            padding: '10px 14px', 
                            borderRadius: '8px', 
                            border: '1px solid rgba(255,255,255,0.1)',
                            background: 'rgba(0,0,0,0.4)',
                            color: 'white',
                            outline: 'none',
                            fontFamily: 'monospace'
                        }}
                    />
                    <button className="btn-primary" onClick={handleSearch} style={{ padding: '0 20px' }}>
                        Scan IP
                    </button>
                </div>
                
                {hasSearched && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }} 
                        animate={{ opacity: 1, y: 0 }}
                        style={{ 
                            marginTop: '10px', 
                            padding: '16px', 
                            borderRadius: '8px',
                            background: searchResult ? (searchResult.isSuspicious ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)') : 'rgba(255,255,255,0.05)',
                            border: `1px solid ${searchResult ? (searchResult.isSuspicious ? 'var(--accent-red)' : 'var(--accent-green)') : 'var(--border-light)'}`
                        }}
                    >
                        {searchResult ? (
                            <div className="flex-col gap-2">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: 18, fontFamily: 'monospace', fontWeight: 'bold' }}>{searchResult.ip}</span>
                                    <span className={`badge ${searchResult.isSuspicious ? 'badge-danger' : 'badge-success'}`}>
                                        {searchResult.isSuspicious ? 'HIGH RISK' : 'CLEAN'}
                                    </span>
                                </div>
                                <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '8px 0' }} />
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: 13 }}>
                                    <div>
                                        <span className="subtitle" style={{ fontSize: 10 }}>ASSOCIATED FILE</span>
                                        <div>{searchResult.name}</div>
                                    </div>
                                    <div>
                                        <span className="subtitle" style={{ fontSize: 10 }}>DETECTED TYPE</span>
                                        <div>{searchResult.detectedType || 'Unknown Media'}</div>
                                    </div>
                                    <div>
                                        <span className="subtitle" style={{ fontSize: 10 }}>LAST SEEN</span>
                                        <div>{new Date(searchResult.time).toLocaleString()}</div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                                <Info size={16} /> No history found for this IP address in the local database.
                            </div>
                        )}
                    </motion.div>
                )}
            </div>

            <div className="glass-panel mt-4" style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                {/* Placeholder for Network Graph */}
                <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(var(--accent-blue) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />

                <motion.div
                    animate={{ x: [0, 20, -10, 0], y: [0, -15, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    style={{ width: 40, height: 40, borderRadius: 20, background: 'var(--accent-blue)', position: 'absolute', left: '20%', top: '30%', boxShadow: '0 0 20px var(--accent-blue)' }}
                />
                <motion.div
                    animate={{ x: [0, -20, 10, 0], y: [0, 15, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 5 }}
                    style={{ width: 50, height: 50, borderRadius: 25, background: 'var(--accent-purple)', position: 'absolute', right: '30%', bottom: '20%', boxShadow: '0 0 20px var(--accent-purple)' }}
                />
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    style={{ width: 20, height: 20, borderRadius: 10, background: 'var(--accent-red)', position: 'absolute', right: '45%', top: '40%', boxShadow: '0 0 15px var(--accent-red)' }}
                />

                <svg style={{ position: 'absolute', width: '100%', height: '100%' }}>
                    <path d="M 80 60 Q 150 100 200 80" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none" />
                    <path d="M 200 80 Q 250 120 220 160" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
                </svg>

                <span style={{ position: 'absolute', color: 'rgba(255,255,255,0.6)', fontWeight: 600, letterSpacing: 2 }}>GRAPH CLUSTERING LIVE</span>
            </div>

            <h4 className="mt-4">Blocked Attackers (IP Tracing)</h4>
            <div className="flex-col gap-3">
                {[
                    { ip: '192.168.45.102', reason: 'Repeated Signature Layout Alteration', time: '12m ago', score: 92 },
                    { ip: '10.0.2.14', reason: 'Financial Fraud & Font Mismatch', time: '1h 40m ago', score: 88 },
                    { ip: '172.16.254.1', reason: 'Cross-Document Metadata Spoofing', time: '3h ago', score: 97 }
                ].map((block, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * idx }}
                        className="flex-row justify-between glass-panel"
                        style={{ padding: '12px 16px', background: 'rgba(239, 68, 68, 0.05)' }}
                    >
                        <div className="flex-row gap-3">
                            <ShieldBan size={20} color="var(--accent-red)" />
                            <div className="flex-col">
                                <span style={{ fontWeight: 600, fontSize: 14 }}>{block.ip}</span>
                                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{block.reason}</span>
                            </div>
                        </div>
                        <div className="flex-col" style={{ alignItems: 'flex-end' }}>
                            <span className="badge badge-danger" style={{ fontSize: 10 }}>Score: {block.score}%</span>
                            <span style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>{block.time}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <h4 className="mt-4">Self-Learning Adaptation (ACFL Module)</h4>
            <div className="glass-panel">
                <div className="flex-row gap-3 mb-3">
                    <Activity size={20} color="var(--accent-green)" />
                    <span style={{ fontSize: 14, fontWeight: 500 }}>Novelty Threshold met for 3 new styles</span>
                </div>
                <div className="progress-bg">
                    <motion.div className="progress-fill" style={{ width: '45%', background: 'var(--accent-green)' }} />
                </div>
                <p className="subtitle" style={{ fontSize: 12, marginTop: 12 }}>
                    Elastic Weight Consolidation (EWC) is active. Preventing catastrophic forgetting while continuing learning.
                </p>
            </div>
        </div>
    );
};

export default Network;
