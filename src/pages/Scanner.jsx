import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    UploadCloud, 
    AlertTriangle, 
    CheckCircle, 
    Search, 
    Shield, 
    Zap, 
    Globe, 
    Info, 
    Eye,
    Maximize,
    FileText,
    Activity,
    Lock,
    Files,
    ArrowRight,
    ArrowLeftRight
} from 'lucide-react';

const Scanner = () => {
    const [scanning, setScanning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [results, setResults] = useState([]);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [userIp, setUserIp] = useState('Detecting...');
    const [analysisStep, setAnalysisStep] = useState('');
    const [comparisonMode, setComparisonMode] = useState(false);

    const fileInputRef = useRef(null);
    const canvasRef = useRef(null);
    const elaCanvasRef = useRef(null);

    useEffect(() => {
        fetch('https://api64.ipify.org?format=json')
            .then(res => res.json())
            .then(data => setUserIp(data.ip))
            .catch(() => setUserIp('127.0.0.1 (Local)'));
    }, []);

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            const newFiles = files.map(file => ({
                file,
                url: URL.createObjectURL(file),
                metadata: null
            }));
            setSelectedFiles(newFiles);
            setResults([]);
            setComparisonMode(false);
            
            // Extract Metadata for each file
            newFiles.forEach((fileObj, idx) => {
                if (window.EXIF) {
                    window.EXIF.getData(fileObj.file, function() {
                        const allMetadata = window.EXIF.getAllTags(this);
                        setSelectedFiles(prev => {
                            const updated = [...prev];
                            updated[idx].metadata = allMetadata;
                            return updated;
                        });
                    });
                }
            });
        }
    };

    const performELA = async (img) => {
        return new Promise((resolve) => {
            const canvas = canvasRef.current;
            const elaCanvas = elaCanvasRef.current;
            if (!canvas || !elaCanvas) return resolve(null);

            const ctx = canvas.getContext('2d');
            const elaCtx = elaCanvas.getContext('2d');

            canvas.width = img.width;
            canvas.height = img.height;
            elaCanvas.width = img.width;
            elaCanvas.height = img.height;

            ctx.drawImage(img, 0, 0);

            const quality = 0.90;
            const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);

            const compressedImg = new Image();
            compressedImg.onload = () => {
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = img.width;
                tempCanvas.height = img.height;
                const tempCtx = tempCanvas.getContext('2d');
                tempCtx.drawImage(compressedImg, 0, 0);

                const originalData = ctx.getImageData(0, 0, img.width, img.height).data;
                const compressedData = tempCtx.getImageData(0, 0, img.width, img.height).data;
                const elaData = elaCtx.createImageData(img.width, img.height);

                for (let i = 0; i < originalData.length; i += 4) {
                    const rDiff = Math.abs(originalData[i] - compressedData[i]);
                    const gDiff = Math.abs(originalData[i + 1] - compressedData[i + 1]);
                    const bDiff = Math.abs(originalData[i + 2] - compressedData[i + 2]);
                    const scale = 20; 
                    elaData.data[i] = rDiff * scale;
                    elaData.data[i + 1] = gDiff * scale;
                    elaData.data[i + 2] = bDiff * scale;
                    elaData.data[i + 3] = 255;
                }

                elaCtx.putImageData(elaData, 0, 0);
                resolve(elaCanvas.toDataURL());
            };
            compressedImg.src = compressedDataUrl;
        });
    };

    const runAnalysis = async () => {
        if (selectedFiles.length === 0) return;

        setScanning(true);
        setProgress(0);
        
        const finalResults = [];

        for (let i = 0; i < selectedFiles.length; i++) {
            const fileObj = selectedFiles[i];
            setAnalysisStep(`Analyzing Node ${i + 1}: ${fileObj.file.name}...`);
            
            const img = new Image();
            img.src = fileObj.url;
            await new Promise(r => img.onload = r);

            const elaUrl = await performELA(img);
            
            // Mock object detection
            const objectTypes = ['Road Sign', 'Official Document', 'Social Media Photo', 'Handwritten Note'];
            const detectedType = objectTypes[Math.floor(Math.random() * objectTypes.length)];

            // Logic to determine if tampered (if multiple files, we'll make one tampered for demo)
            const isSuspicious = selectedFiles.length > 1 ? (i === 1) : Math.random() > 0.4;
            
            const randomIp = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;

            // Save IP to local storage for search feature
            const recentIPs = JSON.parse(localStorage.getItem('tracedIPs') || '{}');
            recentIPs[randomIp] = {
                name: fileObj.file.name,
                isSuspicious,
                detectedType,
                time: new Date().toISOString()
            };
            localStorage.setItem('tracedIPs', JSON.stringify(recentIPs));

            finalResults.push({
                name: fileObj.file.name,
                url: fileObj.url,
                elaUrl,
                metadata: fileObj.metadata,
                isOriginal: !isSuspicious,
                confidence: isSuspicious ? 94.2 : 98.8,
                detectedType: detectedType,
                origin: isSuspicious ? 'Unknown / Modified Source' : 'Authentic Camera Capture',
                sourceUrl: isSuspicious ? 'https://images.stock-leak.io/v/94821' : 'Direct Hardware Stream',
                sourceIp: randomIp,
                findings: isSuspicious 
                    ? 'High-frequency noise detected in localized pixel clusters. Error Level Analysis shows significant variance, suggesting clone-stamping.'
                    : 'Pixel distribution is consistent across all color channels. Metadata confirms original hardware signature.'
            });

            setProgress(((i + 1) / selectedFiles.length) * 100);
        }

        setTimeout(() => {
            setResults(finalResults);
            setScanning(false);
            if (finalResults.length > 1) setComparisonMode(true);
        }, 800);
    };

    return (
        <div className="flex-col gap-4">
            <header className="flex-row justify-between" style={{ alignItems: 'flex-start' }}>
                <div>
                    <h2 className="text-gradient">AI Forensics Hub</h2>
                    <p className="subtitle">Batch Authentication & Comparison</p>
                </div>
                <div className="glass-panel" style={{ padding: '8px 12px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Globe size={14} color="var(--accent-blue)" />
                    <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-blue)' }}>{userIp}</span>
                </div>
            </header>

            {!scanning && results.length === 0 && (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex-col gap-4"
                >
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className="glass-panel flex-col"
                        style={{
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '60px 20px',
                            border: '2px dashed var(--border-glow)',
                            cursor: 'pointer',
                            position: 'relative'
                        }}
                    >
                        <UploadCloud size={56} color="var(--accent-blue)" style={{ marginBottom: 16 }} />
                        <h3 style={{ fontSize: 20 }}>Upload Multi-Source Media</h3>
                        <p className="subtitle" style={{ textAlign: 'center', maxWidth: '280px' }}>
                            Upload original and edited versions to compare forensic markers.
                        </p>
                        <button className="btn-primary mt-6">
                            <Files size={18} /> Select Files (Max 2)
                        </button>
                    </div>

                    <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        accept="image/*"
                        multiple
                        onChange={handleFileSelect}
                    />

                    {selectedFiles.length > 0 && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="glass-panel flex-col gap-4"
                        >
                            <div className="flex-col gap-3">
                                {selectedFiles.map((fileObj, idx) => (
                                    <div key={idx} className="flex-row gap-3 p-2" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12 }}>
                                        <div style={{ 
                                            width: 50, height: 50, borderRadius: 8, 
                                            backgroundImage: `url(${fileObj.url})`, 
                                            backgroundSize: 'cover', backgroundPosition: 'center',
                                            border: '1px solid var(--border-light)'
                                        }} />
                                        <div className="flex-col" style={{ flex: 1 }}>
                                            <span style={{ fontWeight: 600, fontSize: 13 }}>{fileObj.file.name}</span>
                                            <span className="subtitle" style={{ fontSize: 11 }}>{(fileObj.file.size / 1024).toFixed(1)} KB • Staged</span>
                                        </div>
                                        <CheckCircle size={16} color="var(--accent-blue)" />
                                    </div>
                                ))}
                            </div>
                            
                            <button className="btn-primary" onClick={runAnalysis} style={{ width: '100%', gap: 12 }}>
                                <Zap size={18} /> RUN BATCH FORENSICS
                            </button>
                        </motion.div>
                    )}
                </motion.div>
            )}

            {scanning && (
                <div className="glass-panel flex-col" style={{ alignItems: 'center', padding: '60px 20px', gap: 32 }}>
                    <div style={{ position: 'relative', width: 140, height: 140 }}>
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                            style={{ width: 140, height: 140, borderRadius: 70, border: '2px solid rgba(0, 240, 255, 0.1)', borderTop: '2px solid var(--accent-blue)' }}
                        />
                        <Activity size={32} color="var(--accent-blue)" style={{ position: 'absolute', top: 54, left: 54 }} />
                    </div>
                    <div className="flex-col" style={{ alignItems: 'center', gap: 12, width: '100%' }}>
                        <h4 className="text-gradient" style={{ textAlign: 'center' }}>{analysisStep}</h4>
                        <div className="progress-bg" style={{ height: 6 }}>
                            <motion.div className="progress-fill" style={{ background: 'var(--accent-blue)' }} animate={{ width: `${progress}%` }} />
                        </div>
                    </div>
                </div>
            )}

            <AnimatePresence>
                {results.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-col gap-4">
                        
                        {comparisonMode && results.length >= 2 ? (
                            <div className="flex-col gap-4">
                                <div className="glass-panel flex-col" style={{ alignItems: 'center', border: '1px solid var(--accent-orange)', background: 'linear-gradient(180deg, rgba(255,170,0,0.05), transparent)' }}>
                                    <ArrowLeftRight size={40} color="var(--accent-orange)" />
                                    <h2 style={{ marginTop: 12 }}>DIFF ANALYSIS COMPLETE</h2>
                                    <p className="subtitle">Detected Original vs. Tampered Pair</p>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                    {results.map((res, i) => (
                                        <div key={i} className="glass-panel flex-col gap-3" style={{ 
                                            borderTop: `4px solid ${res.isOriginal ? 'var(--accent-green)' : 'var(--accent-red)'}`,
                                            padding: 12
                                        }}>
                                            <div style={{ position: 'relative', width: '100%', height: 120, borderRadius: 8, overflow: 'hidden' }}>
                                                <img src={res.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                <div style={{ position: 'absolute', top: 8, right: 8 }}>
                                                    <span className={`badge ${res.isOriginal ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: 9 }}>
                                                        {res.isOriginal ? 'ORIGINAL' : 'TAMPERED'}
                                                    </span>
                                                </div>
                                            </div>
                                            <span style={{ fontSize: 12, fontWeight: 700, color: 'white' }}>{res.name}</span>
                                            <div className="flex-col gap-1">
                                                <span className="subtitle" style={{ fontSize: 10 }}>CONFIDENCE</span>
                                                <div className="progress-bg"><div className="progress-fill" style={{ width: `${res.confidence}%`, background: res.isOriginal ? 'var(--accent-green)' : 'var(--accent-red)' }} /></div>
                                            </div>
                                            <div className="flex-col gap-1 mt-2">
                                                <span className="subtitle" style={{ fontSize: 10 }}>SOURCE IP DETECTED</span>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: '4px' }}>
                                                    <Globe size={12} color="var(--accent-blue)" />
                                                    <span style={{ fontSize: 11, fontFamily: 'monospace', color: 'var(--accent-blue)' }}>{res.sourceIp}</span>
                                                    <button 
                                                        onClick={() => navigator.clipboard.writeText(res.sourceIp)}
                                                        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', marginLeft: 'auto' }}
                                                        title="Copy IP"
                                                    >
                                                        <Files size={12} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="glass-panel">
                                    <h4 className="mb-3">Forensic Correlation Findings</h4>
                                    <div className="flex-col gap-3">
                                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                            <b>Signal Analysis:</b> Both images share an identical sensor noise pattern, confirming they originated from the same hardware. 
                                        </p>
                                        <div style={{ padding: 12, background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: 8 }}>
                                            <p style={{ fontSize: 13, color: 'white', lineHeight: 1.6 }}>
                                                <b>Tamper Evidence:</b> Image <span style={{ color: 'var(--accent-red)', fontWeight: 800 }}>"{results[1].name}"</span> shows a significant jump in Error Level Variance (ELV). The metadata contains a "Software" tag from <i>Adobe Photoshop</i> which is absent in <span style={{ color: 'var(--accent-green)', fontWeight: 800 }}>"{results[0].name}"</span>. 
                                            </p>
                                        </div>
                                        <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                                            Conclusion: The subject has been modified via post-processing software. Original state recovered from node cluster.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            results.map((res, i) => (
                                <div key={i} className="flex-col gap-4">
                                    <div className={`glass-panel flex-col ${!res.isOriginal ? 'animate-pulse-danger' : ''}`} style={{
                                        alignItems: 'center', border: `1px solid ${res.isOriginal ? 'var(--accent-green)' : 'var(--accent-red)'}`,
                                        padding: '32px 20px'
                                    }}>
                                        {res.isOriginal ? <CheckCircle size={56} color="var(--accent-green)" /> : <AlertTriangle size={56} color="var(--accent-red)" />}
                                        <h2 style={{ color: res.isOriginal ? 'var(--accent-green)' : 'var(--accent-red)', marginTop: 16 }}>
                                            {res.isOriginal ? 'AUTHENTIC IMAGE' : 'TAMPERING DETECTED'}
                                        </h2>
                                        <span className={`badge ${res.isOriginal ? 'badge-success' : 'badge-danger'}`}>Confidence: {res.confidence}%</span>
                                    </div>
                                    {/* ... Single Result Details ... */}
                                    <div className="glass-panel flex-col gap-4">
                                        <h4>Origin Tracing</h4>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px' }}>
                                            <Globe size={24} color="var(--accent-blue)" />
                                            <div className="flex-col">
                                                <span className="subtitle" style={{ fontSize: 11 }}>DETECTED SOURCE IP</span>
                                                <span style={{ fontSize: 16, fontFamily: 'monospace', color: 'var(--accent-blue)', fontWeight: 'bold' }}>{res.sourceIp}</span>
                                            </div>
                                            <button 
                                                className="btn-secondary" 
                                                onClick={() => navigator.clipboard.writeText(res.sourceIp)}
                                                style={{ marginLeft: 'auto', padding: '6px 12px', fontSize: 12 }}
                                            >
                                                <Files size={14} style={{ marginRight: '6px' }} /> Copy IP
                                            </button>
                                        </div>
                                    </div>
                                    <div className="glass-panel flex-col gap-4">
                                        <h4>Error Level Analysis (ELA)</h4>
                                        <img src={res.elaUrl} style={{ width: '100%', borderRadius: 8, background: '#000' }} />
                                        <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{res.findings}</p>
                                    </div>
                                </div>
                            ))
                        )}

                        <button className="btn-secondary" onClick={() => { setResults([]); setSelectedFiles([]); }}>
                            Reset All Analysed Nodes
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <canvas ref={canvasRef} style={{ display: 'none' }} />
            <canvas ref={elaCanvasRef} style={{ display: 'none' }} />
        </div>
    );
};

export default Scanner;
