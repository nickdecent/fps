import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

export const Badge = ({ value }) => {
    const [prevValue, setPrevValue] = useState(value);
    const [isBumped, setIsBumped] = useState(false);

    useEffect(() => {
        if (value !== prevValue) {
            setIsBumped(true);
            const timer = setTimeout(() => setIsBumped(false), 300);
            setPrevValue(value);
            return () => clearTimeout(timer);
        }
    }, [value, prevValue]);

    return (
        <motion.div
            animate={isBumped ? { scale: 1.15 } : { scale: 1 }}
            className={clsx(
                "inline-flex items-center justify-center px-4 py-1.5 rounded-full font-bold text-lg",
                "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_15px_-5px_rgba(34,211,238,0.3)]"
            )}
        >
            <span className="mr-1">$</span>
            <AnimatePresence mode='popLayout'>
                <motion.span
                    key={value}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="inline-block"
                >
                    {value.toLocaleString()}
                </motion.span>
            </AnimatePresence>
        </motion.div>
    );
};
