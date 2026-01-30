import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCcw, Cpu, User, LogOut, Save, FileText } from 'lucide-react';
import { useBuild } from '../context/BuildContext';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { useNavigate, Link } from 'react-router-dom';

export const Header = () => {
    const { totalPrice, resetBuild } = useBuild();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Simple auth check
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-40 bg-[#020617]/80 backdrop-blur-lg border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                        <Cpu className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-white">
                            Synax<span className="text-cyan-400">Lab</span>
                        </h1>
                        <p className="text-[10px] items-center flex gap-1 font-medium text-slate-400 uppercase tracking-widest">
                            PC Builder <span className="px-1 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[8px]">BETA</span>
                        </p>
                    </div>
                </Link>

                <div className="flex items-center gap-6">
                    <div className="hidden sm:flex flex-col items-end">
                        <span className="text-xs text-slate-400 mb-0.5">Estimated Total</span>
                        <Badge value={totalPrice} />
                    </div>

                    <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.5 }}>
                        <Button
                            variant="ghost"
                            onClick={resetBuild}
                            className="p-3 rounded-full hover:bg-red-500/10 hover:text-red-400 text-slate-400"
                            title="Reset Build"
                        >
                            <RefreshCcw size={20} />
                        </Button>
                    </motion.div>

                    {/* User Menu */}
                    <div className="relative">
                        <Button
                            variant="ghost"
                            className="flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full border border-slate-700 bg-slate-900/50 hover:bg-slate-800"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {user?.avatar ? (
                                <img src={user.avatar} alt="Avatar" className="w-6 h-6 rounded-full" />
                            ) : (
                                <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center">
                                    <User size={14} className="text-slate-400" />
                                </div>
                            )}
                            <span className="text-xs font-medium text-slate-300 max-w-[80px] truncate">
                                {user?.name || user?.email?.split('@')[0] || 'Guest'}
                            </span>
                        </Button>

                        <AnimatePresence>
                            {isMenuOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setIsMenuOpen(false)} />
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 top-full mt-2 w-48 bg-[#0b1121] border border-slate-700 rounded-xl shadow-xl overflow-hidden z-20"
                                    >
                                        {user ? (
                                            <div className="p-1">
                                                <button
                                                    onClick={() => { navigate('/saved'); setIsMenuOpen(false); }}
                                                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800/50 hover:text-cyan-400 rounded-lg flex items-center gap-2"
                                                >
                                                    <FileText size={16} /> My Saved Builds
                                                </button>
                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg flex items-center gap-2"
                                                >
                                                    <LogOut size={16} /> Logout
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="p-1">
                                                <button
                                                    onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
                                                    className="w-full text-left px-4 py-2 text-sm text-cyan-400 hover:bg-cyan-500/10 rounded-lg"
                                                >
                                                    Login / Register
                                                </button>
                                            </div>
                                        )}
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </header>
    );
};
