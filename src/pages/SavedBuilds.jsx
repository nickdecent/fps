import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchMyBuilds, deleteBuild } from '../api/client';
import { useBuild } from '../context/BuildContext';
import { Button } from '../components/ui/Button';
import { Layout } from '../components/layout/Layout';
import { Header } from '../components/Header';
import { Trash, Play, Cpu, DollarSign, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export const SavedBuilds = () => {
    const [builds, setBuilds] = useState([]);
    const [loading, setLoading] = useState(true);
    const { setFullBuild } = useBuild();
    const navigate = useNavigate();

    useEffect(() => {
        loadBuilds();
    }, []);

    const loadBuilds = async () => {
        try {
            const data = await fetchMyBuilds();
            setBuilds(data);
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) navigate('/login');
        } finally {
            setLoading(false);
        }
    };

    const handleLoad = (build) => {
        try {
            const parts = JSON.parse(build.parts);
            setFullBuild(parts);
            navigate('/');
        } catch (e) {
            alert("Failed to parse build data");
        }
    };

    const handleDelete = async (id) => {
        if (confirm("Delete this build?")) {
            await deleteBuild(id);
            loadBuilds();
        }
    };

    return (
        <Layout>
            <Header />
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                    <span className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400"><Cpu /></span>
                    My Saved Builds
                </h1>

                {loading ? (
                    <div className="text-slate-400">Loading your masterpieces...</div>
                ) : builds.length === 0 ? (
                    <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl bg-slate-900/20">
                        <p className="text-slate-400 mb-4">You haven't saved any builds yet.</p>
                        <Button onClick={() => navigate('/')}>Start Building</Button>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {builds.map((build, i) => (
                            <motion.div
                                key={build.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/30 transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">{build.name}</h3>
                                    <div className="flex items-center gap-4 text-xs text-slate-400">
                                        <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(build.createdAt).toLocaleDateString()}</span>
                                        <span className="flex items-center gap-1 text-cyan-400 font-bold"><DollarSign size={12} /> {build.totalPrice}</span>
                                    </div>
                                </div>

                                <div className="flex gap-2 w-full md:w-auto">
                                    <Button
                                        className="flex-1 md:flex-none"
                                        onClick={() => handleLoad(build)}
                                    >
                                        <Play size={16} /> Load Build
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        className="text-red-400 hover:bg-red-500/10"
                                        onClick={() => handleDelete(build.id)}
                                    >
                                        <Trash size={16} />
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
};
