import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { clsx } from 'clsx';
import { useBuild } from '../../context/BuildContext';

export const GameStats = ({ games }) => {
    const { buildState } = useBuild();
    const { gpu } = buildState;

    return (
        <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-8 bg-cyan-500 rounded-full" />
                Game Performance Estimator
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {games.map((game, index) => (
                    <GameCard key={game.id} game={game} gpu={gpu} index={index} />
                ))}
            </div>
        </div>
    );
};

const GameCard = ({ game, gpu, index }) => {
    // Simple logic for checking performance based on GPU price/tier
    const getPerformance = () => {
        if (!gpu) return { status: 'Unknown', color: 'text-slate-500', bg: 'bg-slate-800', label: 'Select GPU' };

        // Using price as a proxy for tier for this mockup
        const price = gpu.price;
        const req = game.requirements.minGpuCost;

        if (price >= req * 2) return { status: 'Ultra', fps: '144+ FPS', color: 'text-cyan-400', bg: 'bg-cyan-500/20', label: 'Perfect' };
        if (price >= req) return { status: 'High', fps: '60+ FPS', color: 'text-green-400', bg: 'bg-green-500/20', label: 'Great' };
        if (price >= req * 0.7) return { status: 'Medium', fps: '30-60 FPS', color: 'text-yellow-400', bg: 'bg-yellow-500/20', label: 'Playable' };
        return { status: 'Low', fps: '<30 FPS', color: 'text-red-400', bg: 'bg-red-500/20', label: 'Struggling' };
    };

    const perf = getPerformance();

    return (
        <Card
            className="p-0 overflow-hidden group border-slate-800"
            hover={true}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
        >
            {/* Background Image */}
            <div className="h-48 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent z-10" />
                <img
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-4 left-4 z-20">
                    <h3 className="text-xl font-bold text-white">{game.title}</h3>
                </div>
            </div>

            {/* Stats */}
            <div className="p-4 bg-slate-900/50 backdrop-blur-md border-t border-slate-800">
                <div className="flex justify-between items-center">
                    <div>
                        <div className={clsx("text-sm font-bold", perf.color)}>
                            {perf.status} Settings
                        </div>
                        <div className="text-xs text-slate-400">
                            {perf.fps}
                        </div>
                    </div>
                    <div className={clsx("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider", perf.bg, perf.color)}>
                        {perf.label}
                    </div>
                </div>

                {/* Progress Bar Mock */}
                <div className="mt-3 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: gpu ? (perf.status === 'Ultra' ? '95%' : perf.status === 'High' ? '75%' : '40%') : '0%' }}
                        className={clsx("h-full rounded-full transition-all duration-1000", perf.color.replace('text-', 'bg-'))}
                    />
                </div>
            </div>
        </Card>
    );
};
