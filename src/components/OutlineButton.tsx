import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    fullWidth?: boolean;
}

const OutlineButton: React.FC<ButtonProps> = ({
    children,
    className = '',
    style,
    fullWidth = false,
    ...props
}) => {
    return (
        <button
            className={`outline-button ${className}`}
            style={{
                background: 'transparent',
                color: 'var(--primary-color)',
                border: '1.5px solid var(--primary-color)',
                borderRadius: '999px',
                padding: '12px 32px',
                fontSize: '1rem',
                fontWeight: 600,
                transition: 'all 0.2s ease',
                width: fullWidth ? '100%' : 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                ...style
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FFF8E1'; // Light tint on hover
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--white)';
            }}
            {...props}
        >
            {children}
        </button>
    );
};

export default OutlineButton;
