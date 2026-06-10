import React from 'react';
import PrimaryButton from '../components/PrimaryButton';
import OutlineButton from '../components/OutlineButton';

const Hero: React.FC = () => {
    return (
        <section
            style={{
                position: 'relative',
                width: '100%',
                minHeight: '100vh',
                background: 'linear-gradient(180deg, rgba(255, 235, 193, 0.5) 72.95%, #FFFFFF 97.49%)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                textAlign: 'center',
            }}
        >
            {/* Top Blur Blob Background */}
            <div
                style={{
                    position: 'absolute',
                    width: '2049px',
                    height: '634px',
                    top: '-280px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    filter: 'blur(226px)',
                    zIndex: 0,
                    pointerEvents: 'none',
                }}
            />

            {/* Poster Content Layout */}
            <div style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '100%',
            }}>
                {/* Logo - width: 166px, height: 159px, margin-top: 90px */}
                <img
                    src="/logo.svg"
                    alt="Abhinnati Logo"
                    style={{
                        width: '166px',
                        height: '159px',
                        marginTop: '90px',
                        marginBottom: '60px', // Gap below logo (increased by 22px)
                        objectFit: 'contain',
                        display: 'block',
                    }}
                />

                {/* Heading - width: 514px, height: 39px */}
                <div style={{
                    width: '514px',
                    height: '39px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '18px', // Gap below heading
                }}>
                    <h1 style={{
                        fontWeight: 700,
                        fontSize: '32px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        textAlign: 'center',
                        color: '#555555', // Corrected color
                        margin: 0,
                        whiteSpace: 'nowrap'
                    }}>
                        मराठी व्यवसायांसाठी, मराठी माणसांसाठी.
                    </h1>
                </div>

                {/* Subtext - Max-width: 480px */}
                <p style={{
                    fontSize: '18px',
                    color: '#6F6F6F',
                    maxWidth: '480px',
                    textAlign: 'center',
                    margin: '0 0 56px 0', // Gap below subtext (increased by 22px)
                    lineHeight: '1.6'
                }}>
                    तुमच्या भागातील खात्रीशीर सेवा शोधा किंवा तुमचा व्यवसाय डिजिटल पातळीवर वाढवा
                </p>

                {/* Buttons - Gap: 14px */}
                <div style={{
                    display: 'flex',
                    gap: '14px',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <PrimaryButton
                        style={{
                            padding: '10px 22px',
                            background: '#F59E0B',
                            color: 'white',
                            borderRadius: '999px'
                        }}
                    >
                        व्यवसाय नोंदणी करा
                    </PrimaryButton>
                    <OutlineButton
                        style={{
                            border: '1.5px solid #F59E0B',
                            color: '#F59E0B',
                            background: 'transparent'
                        }}
                    >
                        सेवा शोधा
                    </OutlineButton>
                </div>
            </div>
        </section>
    );
};

export default Hero;
