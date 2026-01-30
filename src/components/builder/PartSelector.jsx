import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Card } from '../ui/Card';
import { clsx } from 'clsx';

export const PartSelector = ({ parts, currentSelection, onSelect, categoryLabel }) => {
    return (
        <div className="space-y-4">
            <p className="text-slate-400">Select a {categoryLabel} for your build:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {parts.map((part) => {
                    const isSelected = currentSelection?.id === part.id;

                    return (
                        <Card
                            key={part.id}
                            onClick={() => onSelect(part)}
                            className={clsx(
                                "cursor-pointer transition-all border-l-4 group relative",
                                isSelected
                                    ? "border-cyan-500 bg-cyan-500/5 ring-1 ring-cyan-500/20"
                                    : "border-slate-800 hover:border-slate-600"
                            )}
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="text-xs font-semibold text-cyan-500 mb-1">{part.brand}</div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-100 transition-colors">
                                        {part.name}
                                    </h3>
                                    <div className="mt-2 inline-block px-2 py-1 rounded bg-slate-800 text-xs text-slate-300">
                                        {part.specs}
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <div className="text-xl font-bold text-white">${part.price}</div>
                                    {isSelected && (
                                        <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center">
                                            <Check size={14} className="text-black" strokeWidth={3} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};
