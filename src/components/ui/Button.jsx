import React from 'react';
import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

export const Button = ({ children, variant = 'primary', className, onClick, disabled, ...props }) => {
    const baseStyles = "px-6 py-2.5 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)]",
        secondary: "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700",
        outline: "border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10",
        ghost: "text-slate-400 hover:text-white hover:bg-slate-800/50"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={!disabled ? { scale: 1.02 } : {}}
            className={twMerge(baseStyles, variants[variant], disabled && "opacity-50 cursor-not-allowed", className)}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {children}
        </motion.button>
    );
};
