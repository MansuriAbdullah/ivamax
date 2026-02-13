import React from 'react';
import { motion } from 'framer-motion';

const ecosystemItems = [
    "Staking System",
    "FTP & UTP",
    "Token Utility Program",
    "DEX Trading & DeFi Earning Modules",
    "IVAMAX Blockchain (Upcoming)",
    "IVAMAX Exchange (Upcoming)"
];

const partners = [
    "Element Marketplace", "CoinMarketCap", "CoinGecko", "Stargate", "BSCScan",
    "PancakeSwap", "Trust Wallet", "MetaMask", "SafePal Wallet", "Binance Web3 Wallet"
];

export default function Ecosystem() {
    return (
        <section className="ecosystem section-padding">
            <div className="container">
                <div className="ecosystem-header text-center">
                    <span className="badge-eco">WEB3 POWERHOUSE</span>
                    <h2 className="title">IVAMAX <span className="text-gradient">ECOSYSTEM</span></h2>
                    <p className="desc">
                        Billion IVAMAX Tokens — Designed for Sustainable Growth.
                    </p>
                </div>

                <div className="grid eco-grid">
                    <div className="eco-list-card glass-card-light">
                        <h3>Core Components</h3>
                        <ul>
                            {ecosystemItems.map((item, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ x: -20, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <span className="bullet"></span> {item}
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    <div className="eco-info-card glass-card-light">
                        <h3>Staking System</h3>
                        <p className="highlight-text">
                            IVAMAX powers a diverse range of Web3 and digital commerce partners.
                        </p>
                        <p className="body-text">
                            From gaming studios and digital stores to DeFi service providers and shopping platforms, IVAMAX supports a wide network of applications that bring real utility and growth to the token economy.
                        </p>

                        <div className="partners-grid">
                            {partners.slice(0, 8).map((p, i) => (
                                <div key={i} className="partner-tag">{p}</div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .ecosystem {
          background: #fff;
          position: relative;
        }
        .ecosystem-header {
          margin-bottom: 4rem;
        }
        .badge-eco {
          color: #EF4444;
          background: #FEF2F2;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1px;
          border: 1px solid #FCA5A5;
        }
        .title {
          font-size: 3rem;
          font-weight: 800;
          margin-top: 1rem;
        }
        
        .eco-grid {
          grid-template-columns: 1fr 1.5fr;
          gap: 3rem;
        }
        
        .glass-card-light {
          background: #F9FAFB;
          border: 1px solid #E5E7EB;
          border-radius: 24px;
          padding: 3rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          height: 100%;
        }
        
        .eco-list-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #111;
          margin-bottom: 2rem;
        }
        .eco-list-card ul {
          list-style: none;
          padding: 0;
        }
        .eco-list-card li {
          padding: 1rem 0;
          border-bottom: 1px solid #E5E7EB;
          font-weight: 600;
          color: #374151;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .bullet {
          width: 8px;
          height: 8px;
          background: #FFD700;
          border-radius: 50%;
        }

        .highlight-text {
          font-size: 1.25rem;
          font-weight: 600;
          color: #111;
          margin-bottom: 1rem;
          line-height: 1.6;
        }
        .body-text {
          color: #6B7280;
          margin-bottom: 2rem;
        }
        
        .partners-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .partner-tag {
          background: #fff;
          border: 1px solid #E5E7EB;
          padding: 8px 16px;
          border-radius: 30px;
          font-size: 0.875rem;
          font-weight: 600;
          color: #4B5563;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        }

        @media (max-width: 991px) {
          .eco-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </section>
    );
}
