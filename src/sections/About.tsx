import React from 'react';

const About: React.FC = () => {
    return (
        <section className="section">
            <div className="container">
                <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
                    <h2 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '24px', color: '#2B2B2B' }}>
                        अभिन्नती म्हणजे काय?
                    </h2>
                    <p style={{ fontSize: '1.15rem', color: '#2B2B2B', lineHeight: '1.6' }}>
                        अभिन्नती हे मराठी समुदायासाठी खास तयार केलेले सेवा मार्केटप्लेस आहे. येथे मराठी व्यवसाय आणि मराठी ग्राहक यांना विश्वासाच्या आधारे जोडले जाते.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '40px',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {/* Card 1: Business Owners */}
                    <div style={{
                        background: '#FCF5E9',
                        borderRadius: '24px',
                        padding: '48px 40px',
                        boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '8px', color: '#2B2B2B' }}>
                            व्यवसाय मालकांसाठी
                        </h3>
                        <p style={{ fontSize: '0.95rem', color: '#6F6F6F', marginBottom: '32px' }}>
                            तुमचा व्यवसाय अधिक लोकांपर्यंत पोहोचवा
                        </p>
                        <p style={{ fontSize: '1.05rem', lineHeight: '1.6', color: '#2B2B2B', marginBottom: '32px', maxWidth: '320px', flex: 1 }}>
                            तुमचा व्यवसाय ऑनलाईन दृश्यमान करा, थेट बुकिंग मिळवा आणि ग्राहकांशी संवाद साधा.
                        </p>
                        <button
                            style={{
                                padding: '12px 32px',
                                background: '#FFFFFF',
                                color: '#2B2B2B',
                                border: 'none',
                                borderRadius: '999px',
                                fontWeight: 600,
                                fontSize: '0.95rem',
                                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0px 6px 16px rgba(0, 0, 0, 0.08)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0px 4px 12px rgba(0, 0, 0, 0.05)';
                            }}
                        >
                            व्यवसाय नोंदणी करा
                        </button>
                    </div>

                    {/* Card 2: Customers */}
                    <div style={{
                        background: '#FCF5E9',
                        borderRadius: '24px',
                        padding: '48px 40px',
                        boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '8px', color: '#2B2B2B' }}>
                            व्यवसाय ग्राहकांसाठी
                        </h3>
                        <p style={{ fontSize: '0.95rem', color: '#6F6F6F', marginBottom: '32px' }}>
                            तुमच्या भागातील स्थानिक सेवा
                        </p>
                        <p style={{ fontSize: '1.05rem', lineHeight: '1.6', color: '#2B2B2B', marginBottom: '32px', maxWidth: '320px', flex: 1 }}>
                            तुमच्या जवळचा खात्रीशीर गवंडी, प्लंबर, वकील किंवा इतर कुठलीही सेवा सहज शोधा.
                        </p>
                        <button
                            style={{
                                padding: '12px 32px',
                                background: '#FFFFFF',
                                color: '#2B2B2B',
                                border: 'none',
                                borderRadius: '999px',
                                fontWeight: 600,
                                fontSize: '0.95rem',
                                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0px 6px 16px rgba(0, 0, 0, 0.08)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0px 4px 12px rgba(0, 0, 0, 0.05)';
                            }}
                        >
                            सेवा शोधा
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
