import React from 'react';
import logo from '../assets/logo-full.png';

const LogoCover = () => {
    return (
        <div className="w-full flex justify-center mb-0 relative overflow-hidden h-[180px] md:h-[220px]">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-bg-base)] z-20"></div>
                <div className="absolute top-[-50%] left-[50%] transform -translate-x-1/2 w-[800px] h-[400px] opacity-10 rounded-full"
                    style={{ background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)' }}>
                </div>
            </div>

            {/* Logo Image */}
            <div className="relative z-10 w-full max-w-lg opacity-15 pointer-events-none select-none flex items-start justify-center pt-8">
                <img
                    src={logo}
                    alt=""
                    style={{
                        width: '100%',
                        height: 'auto',
                        maxHeight: '300px',
                        objectFit: 'contain'
                    }}
                />
            </div>
        </div>
    );
};

export default LogoCover;
