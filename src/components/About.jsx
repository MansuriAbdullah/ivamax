import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function About() {
    const [counters, setCounters] = useState({
        volume: 0,
        investors: 0,
        countries: 0
    });
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    animateCounters();
                    setHasAnimated(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [hasAnimated]);

    const animateCounters = () => {
        const duration = 2000;
        const steps = 60;
        const interval = duration / steps;

        const targets = {
            volume: 350,
            investors: 80,
            countries: 95
        };

        let step = 0;
        const timer = setInterval(() => {
            step++;
            const progress = step / steps;

            setCounters({
                volume: Math.floor(targets.volume * progress),
                investors: Math.floor(targets.investors * progress),
                countries: Math.floor(targets.countries * progress)
            });

            if (step >= steps) {
                clearInterval(timer);
                setCounters(targets);
            }
        }, interval);
    };

    return (
        <section className="about-section section-padding" ref={sectionRef}>
            <div className="container">
                <div className="about-grid">
                    {/* Left Image */}
                    <motion.div
                        className="about-image"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="dashboard-preview glass-card">
                            <div className="preview-header">
                                <span className="preview-title">IVAMAX Platform</span>
                                <span className="preview-badge">Live</span>
                            </div>

                            <div className="chart-area">
                                <svg viewBox="0 0 400 200" className="chart-svg">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
                                            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <motion.path
                                        d="M 0 150 Q 50 120, 100 100 T 200 80 T 300 60 T 400 40"
                                        fill="url(#chartGradient)"
                                        initial={{ pathLength: 0 }}
                                        whileInView={{ pathLength: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 2, ease: "easeInOut" }}
                                    />
                                    <motion.path
                                        d="M 0 150 Q 50 120, 100 100 T 200 80 T 300 60 T 400 40"
                                        fill="none"
                                        stroke="#38BDF8"
                                        strokeWidth="3"
                                        initial={{ pathLength: 0 }}
                                        whileInView={{ pathLength: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 2, ease: "easeInOut" }}
                                    />
                                </svg>
                            </div>

                            <div className="stats-row">
                                <div className="mini-stat-card">
                                    <span className="mini-label">Market Cap</span>
                                    <span className="mini-value">$2.4B</span>
                                </div>
                                <div className="mini-stat-card">
                                    <span className="mini-label">24h Change</span>
                                    <span className="mini-value positive">+12.5%</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Content */}
                    <motion.div
                        className="about-content"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="badge">🚀 ABOUT IVAMAX</span>
                        <h2 className="title">
                            The Future of <br />
                            <span className="gradient-text">Decentralized Finance</span>
                        </h2>
                        <p className="description">
                            IVAMAX is revolutionizing the crypto space with innovative blockchain
                            solutions. Our platform combines security, speed, and simplicity to
                            provide the best DeFi experience for investors worldwide.
                        </p>
                        <p className="description">
                            Join thousands of investors who trust IVAMAX for their crypto journey.
                            With advanced features, transparent operations, and a global community,
                            we're building the future of finance together.
                        </p>

                        <div className="counter-stats">
                            <div className="counter-item">
                                <h3 className="counter-number gradient-text">
                                    ${counters.volume}M+
                                </h3>
                                <p className="counter-label">Trading Volume</p>
                            </div>
                            <div className="counter-item">
                                <h3 className="counter-number gradient-text">
                                    {counters.investors}K+
                                </h3>
                                <p className="counter-label">Active Investors</p>
                            </div>
                            <div className="counter-item">
                                <h3 className="counter-number gradient-text">
                                    {counters.countries}+
                                </h3>
                                <p className="counter-label">Countries</p>
                            </div>
                        </div>

                        <button className="btn btn-gradient">
                            Learn More About Us
                        </button>
                    </motion.div>
                </div>
            </div>

            <style>{`
        .about-section {
          background: var(--bg-secondary);
          position: relative;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .dashboard-preview {
          padding: 2rem;
        }

        .preview-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .preview-title {
          font-weight: 700;
          color: var(--text-primary);
        }

        .preview-badge {
          background: var(--gradient-cyan);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .chart-area {
          background: rgba(56, 189, 248, 0.05);
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .chart-svg {
          width: 100%;
          height: auto;
        }

        .stats-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .mini-stat-card {
          background: rgba(255, 255, 255, 0.5);
          padding: 1rem;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .mini-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .mini-value {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .mini-value.positive {
          color: var(--emerald);
        }

        .about-content {
          padding-left: 2rem;
        }

        .description {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
          font-size: 1.05rem;
        }

        .counter-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin: 3rem 0;
          padding: 2rem 0;
          border-top: 1px solid rgba(0, 0, 0, 0.05);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .counter-item {
          text-align: center;
        }

        .counter-number {
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 0.5rem;
          display: block;
        }

        .counter-label {
          font-size: 0.95rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        @media (max-width: 991px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .about-content {
            padding-left: 0;
          }

          .counter-stats {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
      `}</style>
        </section>
    );
}
