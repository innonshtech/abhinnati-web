import React from 'react';

const HowItWorks: React.FC = () => {
    return (
        <section className="section" style={{ background: '#FFFFFF', padding: '100px 0' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    marginBottom: '80px',
                    color: '#2B2B2B'
                }}>
                    अभिन्नतीच का निवडावी?
                </h2>

                <div style={{ 
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '60px',
                    flexWrap: 'wrap',
                    width: '100%',
                    maxWidth: '960px'
                }}>

                    {/* Card 1 */}
                    <div 
                        style={{
                            width: '100%',
                            maxWidth: '346px',
                            height: '510px',
                            background: '#FCF5E9',
                            borderRadius: '32px',
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.03)',
                            cursor: 'pointer',
                            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-8px)';
                            e.currentTarget.style.boxShadow = '0px 15px 35px rgba(0, 0, 0, 0.06)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0px 10px 30px rgba(0, 0, 0, 0.03)';
                        }}
                    >
                        <img 
                            src="/how-it-works-photo.png" 
                            alt="अभिन्नती कशी कार्य करते?" 
                            style={{
                                width: '100%',
                                height: '230px',
                                borderRadius: '20px',
                                objectFit: 'cover',
                                marginBottom: '36px',
                                display: 'block'
                            }}
                        />
                        <div style={{ padding: '0 16px', textAlign: 'center' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '16px', color: '#2B2B2B' }}>
                                अभिन्नती कशी कार्य करते?
                            </h3>
                            <p style={{ color: '#555555', fontSize: '1.05rem', lineHeight: '1.6', margin: 0 }}>
                                फक्त सेवा शोधा आणि योग्य पुरवठादार निवडा.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div 
                        style={{
                            width: '100%',
                            maxWidth: '346px',
                            height: '510px',
                            background: '#FCF5E9',
                            borderRadius: '32px',
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.03)',
                            cursor: 'pointer',
                            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-8px)';
                            e.currentTarget.style.boxShadow = '0px 15px 35px rgba(0, 0, 0, 0.06)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0px 10px 30px rgba(0, 0, 0, 0.03)';
                        }}
                    >
                        <img 
                            src="/trust-verification-photo.png" 
                            alt="विश्वास आणि पडताळणी" 
                            style={{
                                width: '100%',
                                height: '230px',
                                borderRadius: '20px',
                                objectFit: 'cover',
                                marginBottom: '36px',
                                display: 'block'
                            }}
                        />
                        <div style={{ padding: '0 16px', textAlign: 'center' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '16px', color: '#2B2B2B' }}>
                                विश्वास आणि पडताळणी
                            </h3>
                            <p style={{ color: '#555555', fontSize: '1.05rem', lineHeight: '1.6', margin: 0 }}>
                                सर्व व्यवसायांची पडताळणी केली जाते जेणेकरून ग्राहकांना खात्रीशीर सेवा मिळेल.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
