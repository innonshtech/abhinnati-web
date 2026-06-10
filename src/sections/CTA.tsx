import React from 'react';
import PrimaryButton from '../components/PrimaryButton';
import OutlineButton from '../components/OutlineButton';

const CTA: React.FC = () => {
    return (
        <section className="section" style={{ textAlign: 'center', background: '#FFFFFF' }}>
            <div className="container">
                <h2 style={{
                    fontSize: '2.5rem',
                    fontWeight: 600,
                    marginBottom: '40px',
                    color: '#2B2B2B'
                }}>
                    आजच अभिन्नतीसोबत जोडा
                </h2>

                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <PrimaryButton>व्यवसाय नोंदणी करा</PrimaryButton>
                    <OutlineButton>सेवा शोधा</OutlineButton>
                </div>
            </div>
        </section>
    );
};

export default CTA;
