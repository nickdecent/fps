import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { BuildProvider, useBuild } from './context/BuildContext';
import { Layout } from './components/layout/Layout';
import { Header } from './components/Header';
import { Presets } from './components/builder/Presets';
import { BuilderRow } from './components/builder/BuilderRow';
import { GameStats } from './components/performance/GameStats';
import { Button } from './components/ui/Button';
import { Modal } from './components/ui/Modal';
import { CATEGORIES, PRESETS, GAMES } from './data/mockData';
import { ArrowRight, Copy, Check, Download, Save } from 'lucide-react';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';
import { SavedBuilds } from './pages/SavedBuilds';
import { fetchProducts, saveBuild } from './api/client';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID_HERE";

const BuilderContent = () => {
    const { buildState, selectPart, isComplete, totalPrice } = useBuild();
    const [showSummary, setShowSummary] = useState(false);
    const [copied, setCopied] = useState(false);
    const [dbParts, setDbParts] = useState({});
    const [buildName, setBuildName] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                const allProducts = await fetchProducts();
                const grouped = {};
                allProducts.forEach(p => {
                    if (!grouped[p.category]) grouped[p.category] = [];
                    grouped[p.category].push(p);
                });
                setDbParts(grouped);
            } catch (e) {
                console.error("Failed to load parts", e);
            }
        };
        loadData();
    }, []);

    const handleCopy = () => {
        const text = Object.entries(buildState)
            .map(([key, part]) => `${key.toUpperCase()}: ${part ? part.name : 'Not Selected'}`)
            .join('\n');
        navigator.clipboard.writeText(`SynaxLab Build ($${totalPrice}):\n\n${text}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSaveBuild = async () => {
        if (!localStorage.getItem('token')) {
            alert("Please login to save builds");
            navigate('/login');
            return;
        }
        if (!buildName) {
            alert("Please name your build");
            return;
        }
        setIsSaving(true);
        try {
            await saveBuild(buildName, buildState, totalPrice);
            alert("Build Saved!");
            setShowSummary(false);
        } catch (e) {
            alert("Failed to save build");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Layout>
            <Header />
            <Presets presets={PRESETS} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-3">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold text-white">Core Components</h2>
                        <span className="text-slate-400 text-sm">{Object.values(buildState).filter(x => x).length} / 8 Selected</span>
                    </div>
                    {CATEGORIES.map(category => (
                        <BuilderRow
                            key={category.id}
                            category={category}
                            selectedPart={buildState[category.id]}
                            availableParts={dbParts[category.id] || []}
                            onSelect={selectPart}
                        />
                    ))}
                </div>
                <div className="lg:col-span-4 space-y-6">
                    <div className="sticky top-24 space-y-6">
                        <div className="p-6 rounded-2xl bg-cyan-900/10 border border-cyan-500/20 backdrop-blur-xl">
                            <h3 className="text-cyan-400 font-bold uppercase tracking-wider text-sm mb-2">Build Status</h3>
                            {isComplete ? (
                                <div className="flex items-center gap-2 text-green-400 font-bold mb-4"><Check size={20} /> Ready</div>
                            ) : (
                                <div className="text-slate-300 text-sm mb-4">Select all components.</div>
                            )}
                            <Button className="w-full" onClick={() => setShowSummary(true)}>
                                View Build Summary <ArrowRight size={18} />
                            </Button>
                        </div>
                        <GameStats games={GAMES} />
                    </div>
                </div>
            </div>

            <Modal isOpen={showSummary} onClose={() => setShowSummary(false)} title="Build Summary">
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(buildState).map(([key, part]) => (
                            <div key={key} className="flex justify-between items-center p-3 rounded bg-slate-900/50 border border-slate-800">
                                <span className="text-slate-500 uppercase text-xs font-bold">{key}</span>
                                <span className="text-white font-medium">{part?.name || '---'}</span>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 bg-cyan-900/10 rounded-xl border border-cyan-500/20 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-cyan-400 uppercase tracking-widest">Total</span>
                            <span className="text-3xl font-bold text-white">${totalPrice.toLocaleString()}</span>
                        </div>

                        <div className="flex gap-2 border-t border-slate-700/50 pt-4">
                            <div className="flex-1">
                                <input
                                    placeholder="Name your build..."
                                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white text-sm"
                                    value={buildName}
                                    onChange={e => setBuildName(e.target.value)}
                                />
                            </div>
                            <Button variant="primary" onClick={handleSaveBuild} disabled={isSaving}>
                                <Save size={18} /> {isSaving ? "Saving..." : "Save"}
                            </Button>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="outline" className="flex-1" onClick={handleCopy}>
                                {copied ? <Check size={18} /> : <Copy size={18} />} Copy List
                            </Button>
                        </div>
                    </div>
                </div>
            </Modal>
        </Layout>
    );
};

function App() {
    return (
        <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
            <BuildProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<BuilderContent />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/saved" element={<SavedBuilds />} />
                    </Routes>
                </BrowserRouter>
            </BuildProvider>
        </GoogleOAuthProvider>
    );
}

export default App;
