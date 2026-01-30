import React from 'react';

export const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-[#020617] relative overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
            {/* Background Gradients */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px]" />
                <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-24">
                {children}
            </div>
        </div>
    );
};
