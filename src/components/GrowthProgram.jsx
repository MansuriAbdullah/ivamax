import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Users, Target } from 'lucide-react';

const rewards = [
    "Investing in FTP Plans", "Staking IVAMAX Token", "Holding IVAMAX Lots",
    "Participating in shopping, games, and marketplace", "Sharing referrals and completing ecosystem tasks"
];

export default function GrowthProgram() {
    return (
        <section className="growth-program section-padding">
            <div className="container text-center">
                <span className="badge-pill bg-purple">GROWTH ACCELERATOR</span>
                <h2 className="title mb-8">IVAMAX Growth Accelerator Program</h2>
                <p className="desc max-w-2xl mx-auto mb-12">
                    A rewards campaign that incentivizes users for participating in the IVAMAX ecosystem. Users earn points for:
                </p>

                <div className="grid grid-cols-2 gap-8 mb-16">
                    <div className="card light-bg">
                        <div className="icon-lg bg-green"><TrendingUp size={32} /></div>
                        <h3>Earn Points</h3>
                        <ul>
                            {rewards.map((r, i) => (
                                <li key={i}>{r}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="card light-bg flex-col-center">
                        <div className="icon-lg bg-yellow"><Trophy size={32} /></div>
                        <h3>Unlock Rewards</h3>
                        <p className="big-text">Boost your earning tier.</p>
                        <button className="btn btn-primary mt-8">Join IVAMAX</button>
                    </div>
                </div>

            </div>

            <style>{`
        .bg-purple { background: #EEF2FF; color: #6366F1; border-color: #C7D2FE; }
        .bg-green { background: #D1FAE5; color: #10B981; }
        .bg-yellow { background: #FEF3C7; color: #F59E0B; }
        
        .light-bg {
          background: #fff;
          border: 1px solid #E5E7EB;
          border-radius: 24px;
          padding: 3rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
          text-align: left;
        }

        .icon-lg {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .grid-cols-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        .flex-col-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          justify-content: center;
        }

        .card ul { list-style: disc; padding-left: 1.5rem; color: #4B5563; }
        .card li { margin-bottom: 0.75rem; font-size: 1.1rem; }
        
        .big-text {
           font-size: 1.5rem;
           font-weight: 700;
           color: #111;
           margin-top: 1rem;
        }

        @media (max-width: 768px) {
          .grid-cols-2 { grid-template-columns: 1fr; }
        }
      `}</style>
        </section>
    );
}
