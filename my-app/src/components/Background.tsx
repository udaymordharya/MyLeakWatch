import React from 'react';

const Background = () => {
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-background pointer-events-none">
            {/* 3D Grid Floor */}
            <div className="absolute inset-0 perspective-grid opacity-30">
                <div className="grid-floor"></div>
            </div>

            {/* Floating Orbs/Particles */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-blob"></div>
            <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[80px] animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-32 left-1/3 w-80 h-80 bg-accent/20 rounded-full blur-[90px] animate-blob animation-delay-4000"></div>

            {/* Dynamic Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background/80"></div>
        </div>
    );
};

export default Background;
