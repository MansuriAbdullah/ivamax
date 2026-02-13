import React from 'react';
import { ArrowLeftRight, Activity, ShieldCheck, Map } from 'lucide-react';
import { motion } from 'framer-motion';

const questions = [
    { q: "What is Ivamax Crypto Bank?", a: "Ivamax Crypto Bank is a decentralized finance (DeFi) platform that allows users to stake USDT and earn passive income through secure blockchain protocols." },
    { q: "How do I start staking my USDT?", a: "To start staking, connect your wallet, deposit USDT into one of our secure pools, and start earning daily rewards immediately." },
    { q: "Is my USDT safe while staked?", a: "Yes, we use audited smart contracts and military-grade encryption to ensure your assets are protected at all times." },
    { q: "Can I withdraw my staked USDT anytime?", a: "Yes, our flexible withdrawal policy allows you to access your funds and rewards whenever you need them without lock-in periods." }
];

export default function TrustFramework() {
    const [openIndex, setOpenIndex] = React.useState(0);

    return (
        <section className="framework section-padding" style={{ background: '#fff' }}>
            <div className="container">
                <div className="text-center mb-16">
                    <span className="badge-pill">FAQ & TRUST</span>
                    <h2 className="title">IVAMAX <br />Trust Framework</h2>
                    <p className="subtitle max-w-2xl mx-auto mt-4 text-gray-500">
                        Everything you need to know about our security, transparency, and earning models.
                    </p>
                </div>

                <div className="faq-grid grid">
                    {questions.map((item, i) => (
                        <motion.div
                            key={i}
                            className={`faq-card ${openIndex === i ? 'active' : ''}`}
                            onClick={() => setOpenIndex(i)}
                            layout
                        >
                            <div className="faq-header flex-between">
                                <div className="flex gap-4">
                                    <div className={`icon-box ${openIndex === i ? 'active' : ''}`}>
                                        {i === 0 ? '?' : i === 1 ? '⚡' : i === 2 ? '🛡️' : '💰'}
                                    </div>
                                    <h3>{item.q}</h3>
                                </div>
                                <span className={`arrow ${openIndex === i ? 'rotated' : ''}`}>▼</span>
                            </div>

                            {openIndex === i && (
                                <motion.div
                                    className="faq-body"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <p>{item.a}</p>
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </div>

                <div className="cta-box mt-16 p-8 bg-black rounded-3xl text-white text-center">
                    <h3 className="text-3xl font-bold mb-4">Let's Build the Future of Web3 Finance</h3>
                    <p className="mb-8 opacity-80 max-w-2xl mx-auto">A next-generation token ecosystem enabling predictable earnings, smart wallet flows, and upcoming DeFi innovations.</p>
                    <div className="flex justify-center gap-4">
                        <button className="btn btn-primary" style={{ color: '#000', background: '#FFD700', border: 'none' }}>Contact Team</button>
                        <button className="btn btn-outline" style={{ borderColor: '#333', background: 'transparent', color: '#fff' }}>Community</button>
                    </div>
                </div>
            </div>

            <style>{`
         .faq-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
         }
         
         .faq-card {
            background: #fff;
            border: 1px solid #F3F4F6;
            border-radius: 20px;
            padding: 1.5rem;
            cursor: pointer;
            box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
            transition: all 0.3s ease;
         }
         .faq-card:hover {
            box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);
            transform: translateY(-2px);
         }
         .faq-card.active {
            border-color: #FFD700;
            background: #FFFBEB;
         }
         
         .icon-box {
            width: 40px; height: 40px; 
            background: #F3F4F6; color: #666;
            border-radius: 10px;
            display: flex; align-items: center; justify-content: center;
            font-weight: 700;
            font-size: 1.2rem;
         }
         .icon-box.active {
            background: #FFD700;
            color: #fff;
         }
         
         .faq-header h3 { font-size: 1.1rem; font-weight: 700; color: #111; }
         .arrow { color: #9CA3AF; font-size: 0.8rem; transition: transform 0.3s; }
         .arrow.rotated { transform: rotate(180deg); color: #B45309; }
         
         .faq-body {
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px solid rgba(0,0,0,0.05);
            color: #4B5563;
            line-height: 1.6;
         }
         
         .bg-black { background: #111; padding: 5rem 2rem; border-radius: 40px; }
         .text-3xl { font-size: 2.5rem; }

         @media (max-width: 991px) {
            .faq-grid { grid-template-columns: 1fr; }
         }
      `}</style>
        </section>
    );
}
