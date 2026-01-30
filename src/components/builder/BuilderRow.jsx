import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, X, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { PartSelector } from './PartSelector';
import * as Icons from 'lucide-react';

export const BuilderRow = ({ category, selectedPart, availableParts, onSelect }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Dynamically get icon
    const Icon = Icons[category.icon] || Icons.Box;

    const handleSelect = (part) => {
        onSelect(category.id, part);
        setIsModalOpen(false);
    };

    const handleClear = (e) => {
        e.stopPropagation();
        onSelect(category.id, null);
    };

    return (
        <>
            <motion.div
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`
          group relative flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl border transition-all duration-300
          ${selectedPart
                        ? 'glass border-cyan-500/30 bg-cyan-500/5'
                        : 'border-slate-800/50 hover:bg-slate-900/40 hover:border-slate-700'
                    }
        `}
            >
                {/* Icon & Label */}
                <div className="flex items-center gap-4 min-w-[200px]">
                    <div className={`
            w-12 h-12 rounded-lg flex items-center justify-center transition-colors
            ${selectedPart ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-500 group-hover:bg-slate-700 group-hover:text-slate-200'}
          `}>
                        <Icon size={24} />
                    </div>
                    <div>
                        <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">{category.label}</div>
                        {selectedPart ? (
                            <div className="font-bold text-white">{selectedPart.name}</div>
                        ) : (
                            <div className="text-slate-600 italic">Not Selected</div>
                        )}
                    </div>
                </div>

                {/* Specs & Price (if selected) */}
                {selectedPart && (
                    <div className="flex-1 sm:pl-4 sm:border-l sm:border-slate-800/50">
                        <div className="flex items-center gap-3">
                            <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">{selectedPart.brand}</span>
                            <span className="text-xs text-slate-400 hidden sm:inline-block">{selectedPart.specs}</span>
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 ml-auto mt-2 sm:mt-0">
                    {selectedPart ? (
                        <>
                            <span className="font-bold text-cyan-400 text-lg mr-2">${selectedPart.price}</span>
                            <Button variant="ghost" className="p-2 hover:bg-red-500/10 hover:text-red-400" onClick={handleClear}>
                                <X size={18} />
                            </Button>
                            <Button variant="secondary" className="text-sm px-3" onClick={() => setIsModalOpen(true)}>
                                Change
                            </Button>
                        </>
                    ) : (
                        <Button
                            variant="outline"
                            className="w-full sm:w-auto hover:bg-cyan-500 hover:text-black hover:border-cyan-500 group-hover:shadow-[0_0_15px_-3px_rgba(34,211,238,0.3)]"
                            onClick={() => setIsModalOpen(true)}
                        >
                            <Plus size={18} /> Select
                        </Button>
                    )}
                </div>
            </motion.div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={`Select ${category.label}`}
            >
                <PartSelector
                    parts={availableParts}
                    currentSelection={selectedPart}
                    onSelect={handleSelect}
                    categoryLabel={category.label}
                />
            </Modal>
        </>
    );
};
