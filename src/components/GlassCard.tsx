import React from 'react';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', style }) => {
    return (
        <div
            className={`glass-card ${className}`}
            style={{
                background: 'var(--glass-bg)',
                backdropFilter: 'var(--glass-blur)',
                WebkitBackdropFilter: 'var(--glass-blur)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--card-radius)',
                boxShadow: 'var(--glass-shadow)',
                padding: '24px',
                ...style
            }}
        >
            {children}
        </div>
    );
};

export default GlassCard;
