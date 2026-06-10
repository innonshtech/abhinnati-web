import React from 'react';
import GlassCard from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';
import OutlineButton from '../components/OutlineButton';
import { Briefcase, ShoppingBag, ArrowRight } from 'lucide-react';

const AudienceCards: React.FC = () => {
    return (
        <section style={{ padding: '80px 0', position: 'relative' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>

                {/* Business Owners Card */}
                <GlassCard style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'rgba(255, 153, 51, 0.1)',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '24px',
                        color: '#D97706'
                    }}>
                        <Briefcase size={32} />
                    </div>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px', color: '#1F2937' }}>
                        व्यवसाय मालकांसाठी
                    </h3>
                    <p style={{ fontSize: '1.1rem', color: '#6B7280', marginBottom: '32px', flex: 1 }}>
                        तुमचा व्यवसाय हजारो ग्राहकांपर्यंत पोहोचवा. आजच नोंदणी करा आणि आपल्या व्यवसायाची डिजिटल ओळख निर्माण करा.
                    </p>
                    <PrimaryButton fullWidth>
                        व्यवसाय जोडा <ArrowRight size={18} />
                    </PrimaryButton>
                </GlassCard>

                {/* Customers Card */}
                <GlassCard style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'rgba(59, 130, 246, 0.1)',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '24px',
                        color: '#2563EB'
                    }}>
                        <ShoppingBag size={32} />
                    </div>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px', color: '#1F2937' }}>
                        व्यवसाय ग्राहकांसाठी
                    </h3>
                    <p style={{ fontSize: '1.1rem', color: '#6B7280', marginBottom: '32px', flex: 1 }}>
                        तुमच्या रोजच्या गरजांसाठी विश्वासार्ह मराठी सेवा आणि व्यवसाय शोधा. प्लंबरपासून ते वकिलांपर्यंत सर्व काही एकाच ठिकाणी.
                    </p>
                    <OutlineButton fullWidth style={{ color: '#2563EB', borderColor: 'rgba(37, 99, 235, 0.2)' }}>
                        सेवा एक्सप्लोर करा <ArrowRight size={18} />
                    </OutlineButton>
                </GlassCard>

            </div>
        </section>
    );
};

export default AudienceCards;
