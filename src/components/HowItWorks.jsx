import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    { num: '01', title: 'Connect Your Wallet', desc: 'Start by analyzing the market and creating your account.' },
    { num: '02', title: 'Stake Your Assets', desc: 'Deposit your crypto assets into our secure staking pools.' },
    { num: '03', title: 'Watch Earnings Grow!', desc: 'Monitor your yield in real-time and withdraw rewards daily.' },
    { num: '04', title: 'Withdraw Anytime', desc: 'Withdraw your assets anytime without any lock-in period.' }
];

const assets = [
    { name: 'Bitcoin', symbol: 'BTC Network', apy: '5.2%', color: '#F7931A', icon: '₿' },
    { name: 'Ethereum', symbol: 'ERC-20', apy: '7.8%', color: '#627EEA', icon: 'Ξ' },
    { name: 'Tether', symbol: 'TRC-20', apy: '12.5%', color: '#26A17B', icon: '₮' },
    { name: 'Solana', symbol: 'SOL Network', apy: '9.4%', color: '#14F195', icon: 'S' }
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="how-it-works section-padding">
            <div className="container grid split-grid">
                <div className="steps-container">
                    <h2 className="section-title">How to Grow Your <br /><span className="text-gradient">Crypto Wealth</span></h2>
                    <p className="section-desc">We've simplified the process. Join the most trusted platform for generating passive income.</p>

                    <div className="steps-list">
                        {steps.map((s, i) => (
                            <div key={i} className="step-item flex">
                                <div className="step-num">{s.num}</div>
                                <div className="step-content">
                                    <h4>{s.title}</h4>
                                    <p>{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="wealth-visual">
                    <motion.div
                        className="wealth-card glass-card"
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="card-header">
                            <p>TOTAL BALANCE</p>
                            <h3>$142,593<span>.00</span></h3>
                            <div className="card-actions flex">
                                <button className="c-btn deposit">Deposit</button>
                                <button className="c-btn withdraw">Withdraw</button>
                            </div>
                        </div>

                        <div className="asset-list">
                            <div className="asset-header flex-between">
                                <span>ASSET</span>
                                <span>APY</span>
                            </div>
                            {assets.map((a, i) => (
                                <div key={i} className="asset-item flex-between">
                                    <div className="flex" style={{ gap: '15px' }}>
                                        <div className="asset-icon" style={{ background: a.color }}>{a.icon}</div>
                                        <div>
                                            <p className="a-name">{a.name}</p>
                                            <span className="a-symbol">{a.symbol}</span>
                                        </div>
                                    </div>
                                    <div className="a-apy">{a.apy}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            <style>{`
        .how-it-works {
          background: var(--bg-dark);
          position: relative;
        }
        .split-grid {
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
        }
        .section-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
        }
        .section-desc {
          color: var(--text-muted);
          margin-bottom: 4rem;
          font-size: 1.1rem;
          max-width: 500px;
        }

        .steps-list { display: flex; flex-direction: column; gap: 3rem; position: relative; }
        .steps-list::before {
          content: '';
          position: absolute;
          left: 20px;
          top: 0;
          height: 100%;
          width: 2px;
          background: var(--glass-border);
          z-index: 1;
        }
        .step-item { gap: 2.5rem; position: relative; z-index: 2; }
        .step-num {
          width: 42px;
          height: 42px;
          background: #fff;
          color: #000;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          min-width: 42px;
          box-shadow: 0 0 0 8px var(--bg-dark);
        }
        .step-content h4 { font-size: 1.5rem; margin-bottom: 0.5rem; font-weight: 700; }
        .step-content p { color: var(--text-muted); font-size: 1rem; }

        .wealth-card {
          padding: 3rem;
          border: 1px solid var(--accent);
          box-shadow: 0 0 40px rgba(255, 215, 0, 0.1);
        }
        .card-header { text-align: center; margin-bottom: 3rem; }
        .card-header p { font-size: 12px; color: var(--text-muted); letter-spacing: 1px; margin-bottom: 1rem; }
        .card-header h3 { font-size: 3rem; font-weight: 700; margin-bottom: 2rem; }
        .card-header h3 span { font-size: 1.5rem; opacity: 0.6; }
        
        .card-actions { gap: 1rem; justify-content: center; }
        .c-btn {
          flex: 1;
          padding: 12px;
          border-radius: 12px;
          font-weight: 700;
        }
        .c-btn.deposit { background: #1a1a1a; color: #fff; border: 1px solid #333; }
        .c-btn.withdraw { background: #333; color: #fff; }

        .asset-header { padding: 1rem 0; font-size: 12px; color: var(--text-muted); border-bottom: 1px solid var(--glass-border); margin-bottom: 1rem; }
        .asset-item { padding: 1rem 0; }
        .asset-icon {
          width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; color: #fff;
        }
        .a-name { font-weight: 700; }
        .a-symbol { font-size: 10px; color: var(--text-muted); text-transform: uppercase; }
        .a-apy { color: #00FF88; font-weight: 700; }

        @media (max-width: 991px) {
          .split-grid { grid-template-columns: 1fr; }
          .wealth-visual { margin-top: 4rem; }
          .section-title { font-size: 2.5rem; }
        }
      `}</style>
        </section>
    );
}
