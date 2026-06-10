import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    fullWidth?: boolean;
}

const PrimaryButton: React.FC<ButtonProps> = ({
    children,
    className = '',
    style,
    fullWidth = false,
    ...props
}) => {
    return (
        <button
            className={`primary-button ${className}`}
            style={{
                background: 'var(--primary-color)',
                color: 'var(--white)',
                border: 'none',
                borderRadius: '999px',
                padding: '12px 32px',
                fontSize: '1rem',
                fontWeight: 600,
                boxShadow: 'var(--shadow-button)',
                transition: 'all 0.2s ease',
                width: fullWidth ? '100%' : 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                ...style
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 6px 12px rgba(245, 158, 11, 0.2)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-soft)';
            }}
            {...props}
        >
            {children}
        </button>
    );
};

export default PrimaryButton;
