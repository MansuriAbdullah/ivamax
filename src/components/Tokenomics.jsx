import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, TrendingUp, Lock, Users, Rocket } from 'lucide-react';

const tokenomicsData = [
    { label: 'Public Sale', percentage: 30, color: '#38BDF8', icon: Users },
    { label: 'Staking Rewards', percentage: 25, color: '#A78BFA', icon: TrendingUp },
    { label: 'Team & Advisors', percentage: 15, color: '#F472B6', icon: Lock },
    { label: 'Liquidity Pool', percentage: 20, color: '#22D3EE', icon: PieChart },
    { label: 'Development', percentage: 10, color: '#34D399', icon: Rocket }
];

export default function Tokenomics() {
    const totalPercentage = tokenomicsData.reduce((sum, item) => sum + item.percentage, 0);
    let currentAngle = 0;

    return (
        <section id="tokenomics" className="tokenomics-section section-padding">
            <div className="container">
                <motion.div
                    className="section-header text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="badge">💎 TOKENOMICS</span>
                    <h2 className="title">
                        Token Distribution & <br />
                        <span className="gradient-text">Supply Breakdown</span>
                    </h2>
                    <p className="subtitle mx-auto">
                        Transparent and fair token allocation designed for long-term sustainability
                        and community growth.
                    </p>
                </motion.div>

                <div className="tokenomics-grid">
                    {/* Pie Chart */}
                    <motion.div
                        className="chart-container"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="pie-chart-wrapper">
                            <svg viewBox="0 0 200 200" className="pie-chart">
                                <circle cx="100" cy="100" r="90" fill="rgba(255, 255, 255, 0.5)" />
                                {tokenomicsData.map((item, index) => {
                                    const angle = (item.percentage / 100) * 360;
                                    const startAngle = currentAngle;
                                    currentAngle += angle;

                                    const x1 = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                                    const y1 = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                                    const x2 = 100 + 80 * Math.cos((currentAngle - 90) * Math.PI / 180);
                                    const y2 = 100 + 80 * Math.sin((currentAngle - 90) * Math.PI / 180);

                                    const largeArc = angle > 180 ? 1 : 0;
                                    const pathData = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`;

                                    return (
                                        <motion.path
                                            key={index}
                                            d={pathData}
                                            fill={item.color}
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: index * 0.1 }}
                                            whileHover={{ opacity: 0.8, scale: 1.05 }}
                                            style={{ transformOrigin: '100px 100px' }}
                                        />
                                    );
                                })}
                                <circle cx="100" cy="100" r="50" fill="white" />
                                <text x="100" y="95" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1E293B">
                                    IVAMAX
                                </text>
                                <text x="100" y="110" textAnchor="middle" fontSize="12" fill="#64748B">
                                    Token
                                </text>
                            </svg>

                            <div className="chart-center-info">
                                <span className="total-supply">1B</span>
                                <span className="supply-label">Total Supply</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Distribution List */}
                    <div className="distribution-list">
                        {tokenomicsData.map((item, index) => (
                            <motion.div
                                key={index}
                                className="distribution-item glass-card"
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ x: 5 }}
                            >
                                <div className="item-header">
                                    <div className="item-icon" style={{ background: item.color }}>
                                        <item.icon size={20} color="white" />
                                    </div>
                                    <div className="item-info">
                                        <h4 className="item-label">{item.label}</h4>
                                        <span className="item-percentage">{item.percentage}%</span>
                                    </div>
                                </div>

                                <div className="progress-bar">
                                    <motion.div
                                        className="progress-fill"
                                        style={{ background: item.color }}
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${item.percentage}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, delay: index * 0.1 }}
                                    />
                                </div>
                            </motion.div>
                        ))}

                        {/* Token Info Cards */}
                        <div className="token-info-grid">
                            <motion.div
                                className="info-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.6 }}
                            >
                                <span className="info-label">Token Symbol</span>
                                <span className="info-value">IVAMAX</span>
                            </motion.div>

                            <motion.div
                                className="info-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.7 }}
                            >
                                <span className="info-label">Network</span>
                                <span className="info-value">BSC</span>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .tokenomics-section {
          background: var(--bg-secondary);
          position: relative;
        }

        .tokenomics-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          margin-top: 4rem;
        }

        .chart-container {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .pie-chart-wrapper {
          position: relative;
          width: 100%;
          max-width: 400px;
        }

        .pie-chart {
          width: 100%;
          height: auto;
          filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.1));
        }

        .chart-center-info {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          pointer-events: none;
        }

        .total-supply {
          display: block;
          font-size: 2.5rem;
          font-weight: 900;
          background: var(--gradient-rainbow);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .supply-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .distribution-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .distribution-item {
          padding: 1.5rem;
          transition: var(--transition-base);
        }

        .item-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .item-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
        }

        .item-info {
          flex: 1;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .item-label {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .item-percentage {
          font-size: 1.5rem;
          font-weight: 800;
          background: var(--gradient-rainbow);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          border-radius: 10px;
          transition: width 1s ease;
        }

        .token-info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-top: 1rem;
        }

        .info-card {
          padding: 1.5rem;
          text-align: center;
        }

        .info-label {
          display: block;
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .info-value {
          display: block;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        @media (max-width: 991px) {
          .tokenomics-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .pie-chart-wrapper {
            max-width: 300px;
          }
        }
      `}</style>
        </section>
    );
}
