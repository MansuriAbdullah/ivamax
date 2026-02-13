import React from 'react';
import { Smartphone, Wallet, ArrowRightLeft, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const functions = [
    { icon: <Wallet size={24} color="#6366F1" />, title: "Staking & Rewards", desc: "Stake IVAMAX and earn consistent rewards across the ecosystem while retaining liquidity." },
    { icon: <ArrowRightLeft size={24} color="#10B981" />, title: "Cross-Chain Access (Upcoming)", desc: "Seamlessly move assets across supported chains as we expand through bridge integrations." },
    { icon: <ShieldCheck size={24} color="#F59E0B" />, title: "Manage Your Funds", desc: "View balances, transfer tokens, switch plans, and track capital & profit flow—all from one dashboard." }
];

export default function AppFunctions() {
    return (
        <section className="app-functions section-padding bg-light">
            <div className="container grid split-grid-reverse">
                <div className="content">
                    <span className="badge-pill">MOBILE EXPERIENCE</span>
                    <h2 className="title">User-Friendly <br />App Functions</h2>

                    <div className="functions-list">
                        {functions.map((fn, i) => (
                            <motion.div
                                key={i}
                                className="fn-card"
                                whileHover={{ x: 10 }}
                            >
                                <div className="fn-icon-bg">{fn.icon}</div>
                                <div>
                                    <h4>{fn.title}</h4>
                                    <p>{fn.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="wallet-support">
                        <h4>Supported Wallets</h4>
                        <div className="wallet-logos flex">
                            <span>Metamask</span>
                            <span>WalletConnect</span>
                            <span>Coinbase</span>
                            <span>Keplr</span>
                            <span>Leap</span>
                        </div>
                    </div>

                    <button className="btn btn-primary mt-8">
                        Launch IVAMAX App
                    </button>
                </div>

                <div className="visual text-center">
                    {/* Mockup Placeholder */}
                    <div className="mockup-frame">
                        <div className="screen">
                            <div className="app-header">
                                <span>Hello, User</span>
                                <div className="avatar"></div>
                            </div>
                            <div className="balance-card">
                                <p>Total Balance</p>
                                <h3>$12,450.00</h3>
                            </div>
                            <div className="menu-grid">
                                <div className="menu-item">Stake</div>
                                <div className="menu-item">Swap</div>
                                <div className="menu-item">NFTs</div>
                                <div className="menu-item">More</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .bg-light { background: #F3F4F6; }
        .split-grid-reverse {
          grid-template-columns: 1.2fr 0.8fr;
          gap: 5rem;
          align-items: center;
        }

        .functions-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-top: 3rem;
        }
        .fn-card {
           display: flex;
           gap: 1.5rem;
           background: #fff;
           padding: 1.5rem;
           border-radius: 16px;
           box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
           border: 1px solid #E5E7EB;
        }
        .fn-icon-bg {
          width: 50px;
          height: 50px;
          background: #EEF2FF;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .fn-card h4 {
           font-size: 1.1rem;
           font-weight: 700;
           color: #111;
           margin-bottom: 0.5rem;
        }
        .fn-card p { color: #6B7280; font-size: 0.95rem; line-height: 1.5; }

        .wallet-support { margin-top: 3rem; }
        .wallet-support h4 { font-size: 0.9rem; font-weight: 700; color: #9CA3AF; text-transform: uppercase; margin-bottom: 1rem; }
        .wallet-logos { gap: 1rem; flex-wrap: wrap; }
        .wallet-logos span {
           background: #fff;
           padding: 6px 12px;
           border-radius: 8px;
           font-size: 0.8rem;
           font-weight: 600;
           color: #4B5563;
           border: 1px solid #E5E7EB;
        }

        .mockup-frame {
           background: #111;
           border-radius: 40px;
           padding: 12px;
           box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
           max-width: 320px;
           margin: 0 auto;
        }
        .screen {
           background: #fff;
           border-radius: 32px;
           height: 600px;
           overflow: hidden;
           padding: 20px;
           position: relative;
        }
        .app-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .app-header span { font-weight: 700; font-size: 1.2rem; }
        .avatar { width: 40px; height: 40px; background: #eee; border-radius: 50%; }
        
        .balance-card {
           background: linear-gradient(135deg, #6366F1 0%, #4F46E5 100%);
           color: #fff;
           padding: 2rem;
           border-radius: 20px;
           text-align: center;
           margin-bottom: 2rem;
           box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.3);
        }
        .balance-card h3 { font-size: 2rem; font-weight: 700; margin-top: 0.5rem; }
        
        .menu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .menu-item {
           background: #F9FAFB;
           padding: 1.5rem;
           border-radius: 16px;
           text-align: center;
           font-weight: 600;
           color: #4B5563;
        }

        @media (max-width: 991px) {
          .split-grid-reverse { grid-template-columns: 1fr; }
          .visual { margin-top: 4rem; order: -1; }
        }
      `}</style>
        </section>
    );
}
