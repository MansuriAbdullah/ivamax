import React from 'react';
import { ShieldCheck, Lock, Zap, Settings, DollarSign, TrendingUp, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const securityFeatures = [
    {
        icon: <Lock size={20} color="#00C853" />,
        bg: 'rgba(0, 200, 83, 0.1)',
        title: 'Secure & Transparent',
        desc: 'Powered by audited smart contracts and top-tier DeFi protocols.'
    },
    {
        icon: <Zap size={20} color="#2979FF" />,
        bg: 'rgba(41, 121, 255, 0.1)',
        title: 'Flexible Withdrawals',
        desc: 'Deposit or withdraw your funds anytime with no lock-ins.'
    },
    {
        icon: <Settings size={20} color="#D500F9" />,
        bg: 'rgba(213, 0, 249, 0.1)',
        title: 'Multi-Chain Support',
        desc: 'Compatible with major blockchain networks for faster, cheaper transactions.'
    },
    {
        icon: <DollarSign size={20} color="#FFD600" />,
        bg: 'rgba(255, 214, 0, 0.1)',
        title: 'Stablecoin Farming',
        desc: 'Earn rewards using USDT, a stablecoin pegged to the US Dollar, minimizing volatility risks.'
    },
    {
        icon: <TrendingUp size={20} color="#FF6D00" />,
        bg: 'rgba(255, 109, 0, 0.1)',
        title: 'Real-Time Earnings',
        desc: 'Track your yield growth in real-time with a user-friendly dashboard.'
    }
];

export default function Security() {
    return (
        <section className="security section-padding">
            <div className="container grid security-grid">
                <div className="sec-content">
                    <span className="badge-sec">ENTERPRISE-GRADE SECURITY</span>
                    <h2 className="sec-title">
                        Highly secure. <br />
                        <span style={{ color: 'var(--accent)' }}>Hard to beat.</span>
                    </h2>
                    <p className="sec-desc">
                        Ivamax is a fast, scalable blockchain with low fees. Earn benefits through staking and enjoy top-tier security, making it ideal for decentralized applications and cryptocurrency transactions.
                    </p>

                    <button className="btn btn-dark-sec">
                        Explore Security Features <ShieldCheck size={18} fill="var(--accent)" color="var(--accent)" />
                    </button>

                    <div className="trust-badges flex">
                        <div className="t-badge flex">
                            <div className="tb-icon green"><ShieldCheck size={18} /></div>
                            <div>
                                <h4>Audited</h4>
                                <span>Smart Contracts</span>
                            </div>
                        </div>
                        <div className="t-badge flex">
                            <div className="tb-icon blue"><Lock size={18} /></div>
                            <div>
                                <h4>Insured</h4>
                                <span>Up to $1M</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="sec-list flex-col">
                    {securityFeatures.map((item, index) => (
                        <motion.div
                            key={index}
                            className="sec-card"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="sc-icon" style={{ background: item.bg }}>
                                {item.icon}
                            </div>
                            <div className="sc-text">
                                <h4>{item.title}</h4>
                                <p>{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        .security {
          background: #F9FAFB;
          color: #111;
          overflow: hidden;
        }
        .security-grid {
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
        }
        
        .badge-sec {
          color: #D4A017;
          font-weight: 700;
          letter-spacing: 1px;
          font-size: 11px;
          text-transform: uppercase;
          display: block;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .badge-sec::before {
          content: '⬡';
          font-size: 14px;
        }

        .sec-title {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 2rem;
          color: #000;
        }
        .sec-desc {
          font-size: 1.1rem;
          color: #555;
          margin-bottom: 3rem;
          line-height: 1.7;
          max-width: 90%;
        }

        .btn-dark-sec {
          background: #0A0A0A;
          color: #fff;
          padding: 1rem 2rem;
          border-radius: 12px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        .btn-dark-sec:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.2);
        }

        .trust-badges {
          margin-top: 4rem;
          gap: 3rem;
        }
        .t-badge {
          gap: 12px;
          align-items: center;
        }
        .tb-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .tb-icon.green { background: rgba(0, 200, 83, 0.1); color: #00C853; }
        .tb-icon.blue { background: rgba(41, 121, 255, 0.1); color: #2979FF; }
        .t-badge h4 { font-size: 14px; font-weight: 700; }
        .t-badge span { font-size: 12px; color: #666; }

        .sec-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .sec-card {
          background: #fff;
          padding: 1.5rem;
          border-radius: 16px;
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          border: 1px solid rgba(0,0,0,0.05);
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
          transition: var(--transition);
        }
        .sec-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.05);
          border-color: rgba(0,0,0,0.1);
        }
        .sc-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .sc-text h4 { font-size: 1.1rem; font-weight: 700; margin-bottom: 6px; }
        .sc-text p { font-size: 0.9rem; color: #666; line-height: 1.5; }

        @media (max-width: 991px) {
          .security-grid { grid-template-columns: 1fr; }
          .sec-title { font-size: 3rem; }
        }
      `}</style>
        </section>
    );
}
