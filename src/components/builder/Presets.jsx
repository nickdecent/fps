import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Monitor, Rocket, Briefcase, Trophy, LayoutTemplate } from 'lucide-react';
import { Card } from '../ui/Card';
import { useBuild } from '../../context/BuildContext';

const ICONS = {
    budget: Monitor,
    midrange: Zap,
    'high-end': Rocket,
    workstation: Briefcase,
    streaming: LayoutTemplate,
    ultimate: Trophy
};

export const Presets = ({ presets }) => {
    const { setFullBuild } = useBuild();

    return (
        <div className="mb-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-10"
            >
                <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent mb-4">
                    Start Your Build
                </h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Choose a professionally curated preset to jumpstart your custom PC journey. Fully customizable.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {presets.map((preset, index) => {
                    const Icon = ICONS[preset.id] || Zap;

                    return (
                        <Card
                            key={preset.id}
                            onClick={() => setFullBuild(preset.parts)}
                            className="cursor-pointer group hover:bg-slate-900/80 border-slate-800"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <div className="flex flex-col h-full">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors duration-300">
                                        <Icon size={24} />
                                    </div>
                                    <BadgePrice price={preset.price} />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-1">{preset.label}</h3>
                                <p className="text-sm text-cyan-400 font-medium mb-4">{preset.subLabel}</p>

                                <div className="space-y-2 mt-auto pt-4 border-t border-slate-800/50">
                                    <PartPreview label="CPU" value={preset.parts.cpu.name} />
                                    <PartPreview label="GPU" value={preset.parts.gpu.name} />
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

// Helper sub-components for internal use
const BadgePrice = ({ price }) => (
    <span className="font-bold text-white bg-slate-800 px-3 py-1 rounded-full text-sm border border-slate-700">
        ${price.toLocaleString()}
    </span>
);

const PartPreview = ({ label, value }) => (
    <div className="flex items-center justify-between text-xs">
        <span className="text-slate-500">{label}</span>
        <span className="text-slate-300 truncate max-w-[150px]">{value}</span>
    </div>
);
