import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Card = ({ children, className, hover = true, onClick, ...props }) => {
    return (
        <motion.div
            className={twMerge(
                clsx(
                    "glass rounded-xl p-6 transition-all duration-300 relative overflow-hidden group",
                    hover && "hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.15)] hover:border-cyan-500/30",
                    className
                )
            )}
            whileHover={hover ? { scale: 1.02 } : {}}
            onClick={onClick}
            {...props}
        >
            {/* Decorative gradient blob */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {children}
        </motion.div>
    );
};
