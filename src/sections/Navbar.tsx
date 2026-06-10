import React, { useState, useEffect } from 'react';
import PrimaryButton from '../components/PrimaryButton';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className="navbar"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                padding: isScrolled ? '15px 0' : '20px 0',
                transition: 'all 0.3s ease',
                background: isScrolled ? '#FFFFFF' : 'transparent',
                boxShadow: isScrolled ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
            }}
        >
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                {/* Logo */}
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#2B2B2B', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '32px', height: '32px', background: '#F59E0B', borderRadius: '50%' }}></div>
                    Abhinnati
                </div>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'none', gap: '30px', alignItems: 'center' }}>
                    <a href="#" style={{ textDecoration: 'none', color: '#4B5563', fontWeight: 500 }}>मुख्यपृष्ठ</a>
                    <a href="#" style={{ textDecoration: 'none', color: '#4B5563', fontWeight: 500 }}>सेवा</a>
                    <a href="#" style={{ textDecoration: 'none', color: '#4B5563', fontWeight: 500 }}>आमच्याबद्दल</a>
                    <PrimaryButton style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
                        लॉग इन
                    </PrimaryButton>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    style={{ background: 'none', border: 'none', color: '#1F2937' }}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    background: 'white',
                    padding: '20px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '15px'
                }}>
                    <a href="#" style={{ textDecoration: 'none', color: '#4B5563', fontWeight: 500, padding: '10px' }}>मुख्यपृष्ठ</a>
                    <a href="#" style={{ textDecoration: 'none', color: '#4B5563', fontWeight: 500, padding: '10px' }}>सेवा</a>
                    <a href="#" style={{ textDecoration: 'none', color: '#4B5563', fontWeight: 500, padding: '10px' }}>आमच्याबद्दल</a>
                    <PrimaryButton fullWidth>लॉग इन</PrimaryButton>
                </div>
            )}

            <style>{`
        @media (min-width: 768px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
