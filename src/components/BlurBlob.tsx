import React from 'react';

interface BlurBlobProps {
    className?: string;
    style?: React.CSSProperties;
    color?: string;
    size?: string;
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
}

const BlurBlob: React.FC<BlurBlobProps> = ({
    className = '',
    style,
    color = '#FFEBC1',
    size = '400px',
    top,
    left,
    right,
    bottom
}) => {
    return (
        <div
            className={`blur-blob ${className}`}
            style={{
                position: 'absolute',
                width: size,
                height: size,
                borderRadius: '50%',
                background: color,
                filter: 'blur(120px)',
                opacity: 0.35,
                mixBlendMode: 'multiply',
                zIndex: -1,
                pointerEvents: 'none',
                top,
                left,
                right,
                bottom,
                ...style
            }}
        />
    );
};

export default BlurBlob;
