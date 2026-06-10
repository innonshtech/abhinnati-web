import React from 'react';


const AppDownload: React.FC = () => {
    return (
        <section style={{
            padding: '100px 0 0 0',
            background: '#FFF4DF', // Exact Figma background color
            overflow: 'hidden'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '80px',
                flexWrap: 'wrap-reverse'
            }}>

                {/* Phone Mockup (Sitting at bottom border) */}
                <div style={{ flex: '1 1 350px', display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
                    <div style={{
                        width: '320px',
                        height: '420px',
                        background: '#FFFFFF',
                        border: '12px solid #1A1A1A',
                        borderBottomWidth: '0px',
                        borderTopLeftRadius: '40px',
                        borderTopRightRadius: '40px',
                        borderBottomLeftRadius: '0px',
                        borderBottomRightRadius: '0px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                    }}>
                        {/* Notch */}
                        <div style={{
                            position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)',
                            width: '140px', height: '28px', background: '#1A1A1A',
                            borderBottomLeftRadius: '20px', borderBottomRightRadius: '20px'
                        }}></div>

                        <div style={{ textAlign: 'center', padding: '0 20px', marginTop: '-30px' }}>
                            <img
                                src="/logo.svg"
                                alt="Abhinnati Logo"
                                style={{
                                    width: '180px',
                                    height: 'auto',
                                    objectFit: 'contain',
                                    display: 'block',
                                    margin: '0 auto'
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Text Content Column */}
                <div style={{ flex: '1 1 500px', paddingBottom: '90px' }}>
                    <h2 style={{ 
                        fontSize: 'clamp(2.5rem, 4.5vw, 3.25rem)', 
                        fontWeight: 800, 
                        marginBottom: '32px', 
                        color: '#1C1917', 
                        lineHeight: 1.15 
                    }}>
                        विश्वासार्ह मराठी सेवा,<br />
                        तुमच्या भागात
                    </h2>
                    
                    <div style={{ 
                        display: 'flex', 
                        gap: '40px', 
                        alignItems: 'flex-start',
                        flexWrap: 'wrap' 
                    }}>
                        {/* Description */}
                        <p style={{ 
                            fontSize: '1.25rem', 
                            color: '#57534E', 
                            lineHeight: '1.6', 
                            maxWidth: '280px', 
                            margin: 0 
                        }}>
                            मराठी व्यवसाय आणि ग्राहकांसाठी खास तयार केलेले विश्वासार्ह सेवा ॲप.
                        </p>

                        {/* Badges Stacked Vertically */}
                        <div style={{ 
                            display: 'flex', 
                            flexDirection: 'column', 
                            gap: '12px' 
                        }}>
                            <a 
                                href="#" 
                                style={{ 
                                    display: 'inline-block', 
                                    transition: 'transform 0.2s ease-in-out',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <img 
                                    src="/app-store-badge.svg" 
                                    alt="Download on the App Store" 
                                    style={{ height: '40px', width: 'auto', display: 'block' }} 
                                />
                            </a>

                            <a 
                                href="#" 
                                style={{ 
                                    display: 'inline-block', 
                                    transition: 'transform 0.2s ease-in-out',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <img 
                                    src="/google-play-badge.svg" 
                                    alt="Get it on Google Play" 
                                    style={{ height: '40px', width: 'auto', display: 'block' }} 
                                />
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AppDownload;
