import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, TrendingUp, ShoppingBag, Globe } from 'lucide-react';

const roadmapPhases = [
    {
        quarter: 'Q1 2026',
        title: 'Platform Launch',
        icon: Rocket,
        color: '#38BDF8',
        items: [
            'Beta platform release',
            'Smart contract audit',
            'Community building',
            'Initial token sale'
        ],
        status: 'completed'
    },
    {
        quarter: 'Q2 2026',
        title: 'Exchange Listing',
        icon: TrendingUp,
        color: '#A78BFA',
        items: [
            'Major CEX listings',
            'DEX integration',
            'Mobile app launch',
            'Staking program'
        ],
        status: 'in-progress'
    },
    {
        quarter: 'Q3 2026',
        title: 'NFT Marketplace',
        icon: ShoppingBag,
        color: '#F472B6',
        items: [
            'NFT platform launch',
            'Creator tools',
            'Marketplace features',
            'Cross-chain bridge'
        ],
        status: 'upcoming'
    },
    {
        quarter: 'Q4 2026',
        title: 'Metaverse Expansion',
        icon: Globe,
        color: '#34D399',
        items: [
            'Virtual world integration',
            'Gaming partnerships',
            'DAO governance',
            'Global expansion'
        ],
        status: 'upcoming'
    }
];

export default function Roadmap() {
    return (
        <section id="roadmap" className="roadmap-section section-padding">
            <div className="container">
                <motion.div
                    className="section-header text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="badge">🗺️ ROADMAP</span>
                    <h2 className="title">
                        Our Journey to <br />
                        <span className="gradient-text">Crypto Excellence</span>
                    </h2>
                    <p className="subtitle mx-auto">
                        A clear vision and strategic milestones for building the future of decentralized finance.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="timeline-container">
                    <div className="timeline-line">
                        <motion.div
                            className="timeline-progress"
                            initial={{ width: 0 }}
                            whileInView={{ width: '40%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                        />
                    </div>

                    <div className="roadmap-phases">
                        {roadmapPhases.map((phase, index) => (
                            <motion.div
                                key={index}
                                className="phase-wrapper"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                {/* Timeline Dot */}
                                <motion.div
                                    className={`timeline-dot ${phase.status}`}
                                    style={{ borderColor: phase.color }}
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                                >
                                    <div className="dot-inner" style={{ background: phase.color }} />
                                    <motion.div
                                        className="dot-pulse"
                                        style={{ background: phase.color }}
                                        animate={phase.status === 'in-progress' ? {
                                            scale: [1, 1.5, 1],
                                            opacity: [0.5, 0, 0.5]
                                        } : {}}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                </motion.div>

                                {/* Phase Card */}
                                <motion.div
                                    className="phase-card glass-card"
                                    whileHover={{ y: -8, scale: 1.02 }}
                                >
                                    <div className="phase-header">
                                        <div className="phase-icon" style={{ background: phase.color }}>
                                            <phase.icon size={24} color="white" />
                                        </div>
                                        <div className="phase-info">
                                            <span className="phase-quarter">{phase.quarter}</span>
                                            <h3 className="phase-title">{phase.title}</h3>
                                        </div>
                                        {phase.status === 'completed' && (
                                            <span className="status-badge completed">✓ Done</span>
                                        )}
                                        {phase.status === 'in-progress' && (
                                            <span className="status-badge in-progress">⚡ Active</span>
                                        )}
                                    </div>

                                    <ul className="phase-items">
                                        {phase.items.map((item, i) => (
                                            <motion.li
                                                key={i}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.2 + i * 0.1 }}
                                            >
                                                <span className="item-bullet" style={{ background: phase.color }} />
                                                {item}
                                            </motion.li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        .roadmap-section {
          background: var(--bg-primary);
          position: relative;
          overflow: hidden;
        }

        .timeline-container {
          position: relative;
          margin-top: 4rem;
        }

        .timeline-line {
          position: absolute;
          top: 60px;
          left: 0;
          right: 0;
          height: 4px;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
          z-index: 1;
        }

        .timeline-progress {
          height: 100%;
          background: var(--gradient-rainbow);
          border-radius: 10px;
          position: relative;
        }

        .timeline-progress::after {
          content: '';
          position: absolute;
          right: -8px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          background: var(--gradient-rainbow);
          border-radius: 50%;
          box-shadow: 0 0 20px rgba(56, 189, 248, 0.5);
        }

        .roadmap-phases {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          position: relative;
          z-index: 2;
        }

        .phase-wrapper {
          position: relative;
        }

        .timeline-dot {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 4px solid;
          background: white;
          margin: 0 auto 2rem;
          position: relative;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 48px;
        }

        .dot-inner {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .dot-pulse {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          opacity: 0;
        }

        .timeline-dot.completed .dot-inner {
          background: var(--emerald) !important;
        }

        .phase-card {
          padding: 2rem;
          min-height: 320px;
        }

        .phase-header {
          margin-bottom: 1.5rem;
        }

        .phase-icon {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
          box-shadow: var(--shadow-md);
        }

        .phase-quarter {
          display: block;
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .phase-title {
          font-size: 1.375rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .status-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          margin-top: 0.5rem;
        }

        .status-badge.completed {
          background: var(--emerald-light);
          color: var(--emerald);
        }

        .status-badge.in-progress {
          background: var(--purple-light);
          color: var(--purple);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .phase-items {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .phase-items li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .item-bullet {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          margin-top: 0.5rem;
          flex-shrink: 0;
        }

        @media (max-width: 991px) {
          .roadmap-phases {
            grid-template-columns: repeat(2, 1fr);
          }

          .timeline-line {
            display: none;
          }

          .timeline-dot {
            margin-top: 0;
          }
        }

        @media (max-width: 576px) {
          .roadmap-phases {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </section>
    );
}
