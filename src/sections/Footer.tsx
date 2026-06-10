import React from 'react';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer style={{ background: '#000000', color: '#FFFFFF', padding: '60px 0' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>

                    {/* Column 1: Brand */}
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#FFFFFF' }}>Abhinnati</h3>
                        <p style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>
                            मराठी व्यवसायांसाठी आणि मराठी माणसांसाठी एक हक्काचे व्यासपीठ.
                        </p>
                    </div>

                    {/* Column 2: Made in India */}
                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '20px', color: '#FFFFFF' }}>माहिती</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '10px', color: '#9CA3AF', fontSize: '0.9rem' }}>Made in India 🇮🇳</li>
                            <li style={{ marginBottom: '10px' }}><a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '0.9rem' }}>आमच्याबद्दल</a></li>
                            <li style={{ marginBottom: '10px' }}><a href="#" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '0.9rem' }}>गोपनीयता धोरण</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact */}
                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '20px', color: '#FFFFFF' }}>संपर्क साधा</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#9CA3AF', marginBottom: '10px' }}>
                            <Mail size={18} />
                            <span style={{ fontSize: '0.9rem' }}>support@abhinnati.com</span>
                        </div>
                        <p style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>
                            पुणे, महाराष्ट्र - 411001
                        </p>
                    </div>

                    {/* Column 4: Social */}
                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '20px', color: '#FFFFFF' }}>सोशल मीडिया</h4>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <a href="#" style={{ color: '#FFFFFF' }}><Facebook size={20} /></a>
                            <a href="#" style={{ color: '#FFFFFF' }}><Twitter size={20} /></a>
                            <a href="#" style={{ color: '#FFFFFF' }}><Instagram size={20} /></a>
                        </div>
                    </div>

                </div>

                <div style={{ borderTop: '1px solid #333', marginTop: '40px', paddingTop: '20px', textAlign: 'center', color: '#6B7280', fontSize: '0.8rem' }}>
                    &copy; {new Date().getFullYear()} Abhinnati. सर्व हक्क राखीव.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
