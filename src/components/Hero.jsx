import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Sparkles } from 'lucide-react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="hero-section">
      {/* Floating Crypto Icons */}
      <div className="floating-icons">
        <motion.div
          className="crypto-icon"
          style={{ top: '20%', left: '10%' }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ₿
        </motion.div>
        <motion.div
          className="crypto-icon"
          style={{ top: '60%', right: '15%' }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        >
          Ξ
        </motion.div>
        <motion.div
          className="crypto-icon"
          style={{ bottom: '20%', left: '15%' }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 15, 0]
          }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
        >
          ₮
        </motion.div>
      </div>

      <div className="container">
        <div className="hero-grid">
          {/* Left Content */}
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="badge">
                <Sparkles size={14} /> Smart Crypto Platform
              </span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Smart Crypto <br />
              <span className="gradient-text">Investments</span> <br />
              Made Simple
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Experience the future of decentralized finance with IVAMAX.
              Secure, transparent, and innovative blockchain solutions for everyone.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <button className="btn btn-gradient">
                Get Started <ArrowRight size={18} />
              </button>
              <button className="btn btn-outline">
                Explore Tokens
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="hero-stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="stat-item">
                <h3 className="stat-number gradient-text">$350M+</h3>
                <p className="stat-label">Trading Volume</p>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <h3 className="stat-number gradient-text">80K+</h3>
                <p className="stat-label">Active Investors</p>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <h3 className="stat-number gradient-text">95+</h3>
                <p className="stat-label">Countries</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
            }}
          >
            <div className="dashboard-mockup glass-card">
              <div className="mockup-header">
                <div className="mockup-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="mockup-title">IVAMAX Dashboard</span>
              </div>

              <div className="mockup-content">
                <div className="balance-card">
                  <span className="balance-label">Total Balance</span>
                  <h2 className="balance-amount">$24,580.00</h2>
                  <div className="balance-change positive">
                    <TrendingUp size={16} />
                    <span>+12.5% this month</span>
                  </div>
                </div>

                <div className="crypto-list">
                  <div className="crypto-item">
                    <div className="crypto-icon btc">₿</div>
                    <div className="crypto-info">
                      <span className="crypto-name">Bitcoin</span>
                      <span className="crypto-amount">0.5 BTC</span>
                    </div>
                    <div className="crypto-value">
                      <span className="value">$12,450</span>
                      <span className="change positive">+5.2%</span>
                    </div>
                  </div>

                  <div className="crypto-item">
                    <div className="crypto-icon eth">Ξ</div>
                    <div className="crypto-info">
                      <span className="crypto-name">Ethereum</span>
                      <span className="crypto-amount">3.2 ETH</span>
                    </div>
                    <div className="crypto-value">
                      <span className="value">$8,640</span>
                      <span className="change positive">+3.8%</span>
                    </div>
                  </div>

                  <div className="crypto-item">
                    <div className="crypto-icon usdt">₮</div>
                    <div className="crypto-info">
                      <span className="crypto-name">USDT</span>
                      <span className="crypto-amount">3,490 USDT</span>
                    </div>
                    <div className="crypto-value">
                      <span className="value">$3,490</span>
                      <span className="change neutral">0.0%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="float-card card-1"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="mini-stat">
                <span className="mini-label">24h Volume</span>
                <span className="mini-value">$2.4M</span>
              </div>
            </motion.div>

            <motion.div
              className="float-card card-2"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
            >
              <div className="mini-stat">
                <span className="mini-label">Active Users</span>
                <span className="mini-value">12.5K</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 140px 0 80px;
          position: relative;
          overflow: hidden;
        }

        .floating-icons {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .crypto-icon {
          position: absolute;
          font-size: 4rem;
          opacity: 0.1;
          font-weight: bold;
          color: var(--purple);
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .hero-content {
          z-index: 2;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          letter-spacing: -0.03em;
        }

        .hero-description {
          font-size: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 2.5rem;
          max-width: 500px;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .hero-stats {
          display: flex;
          align-items: center;
          gap: 2rem;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow: var(--shadow-md);
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .stat-divider {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, transparent, var(--text-muted), transparent);
        }

        .hero-visual {
          position: relative;
          transition: transform 0.3s ease;
        }

        .dashboard-mockup {
          padding: 1.5rem;
          max-width: 500px;
          margin: 0 auto;
        }

        .mockup-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .mockup-dots {
          display: flex;
          gap: 6px;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .dot.red { background: #EF4444; }
        .dot.yellow { background: #F59E0B; }
        .dot.green { background: #10B981; }

        .mockup-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .balance-card {
          background: var(--gradient-blue);
          padding: 2rem;
          border-radius: 16px;
          margin-bottom: 1.5rem;
          color: white;
        }

        .balance-label {
          font-size: 0.875rem;
          opacity: 0.9;
          display: block;
          margin-bottom: 0.5rem;
        }

        .balance-amount {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .balance-change {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .balance-change.positive {
          color: rgba(255, 255, 255, 0.95);
        }

        .crypto-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .crypto-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 12px;
          transition: var(--transition-base);
        }

        .crypto-item:hover {
          background: rgba(255, 255, 255, 0.8);
          transform: translateX(5px);
        }

        .crypto-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: bold;
        }

        .crypto-icon.btc {
          background: linear-gradient(135deg, #F7931A 0%, #FFA500 100%);
          color: white;
        }

        .crypto-icon.eth {
          background: linear-gradient(135deg, #627EEA 0%, #8A9FFF 100%);
          color: white;
        }

        .crypto-icon.usdt {
          background: linear-gradient(135deg, #26A17B 0%, #50AF95 100%);
          color: white;
        }

        .crypto-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .crypto-name {
          font-weight: 600;
          color: var(--text-primary);
          font-size: 0.95rem;
        }

        .crypto-amount {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .crypto-value {
          text-align: right;
          display: flex;
          flex-direction: column;
        }

        .value {
          font-weight: 700;
          color: var(--text-primary);
          font-size: 1rem;
        }

        .change {
          font-size: 0.8rem;
          font-weight: 600;
        }

        .change.positive { color: var(--emerald); }
        .change.neutral { color: var(--text-muted); }

        .float-card {
          position: absolute;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          padding: 1rem 1.5rem;
          border-radius: 12px;
          box-shadow: var(--shadow-lg);
          border: 1px solid rgba(255, 255, 255, 0.5);
        }

        .card-1 {
          top: 10%;
          right: -10%;
        }

        .card-2 {
          bottom: 15%;
          left: -5%;
        }

        .mini-stat {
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
          background: var(--gradient-purple);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @media (max-width: 991px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .hero-title {
            font-size: 3rem;
          }

          .hero-description {
            font-size: 1.125rem;
          }

          .hero-stats {
            flex-wrap: wrap;
            gap: 1.5rem;
          }

          .stat-divider {
            display: none;
          }

          .float-card {
            display: none;
          }

          .crypto-icon {
            font-size: 3rem;
          }
        }

        @media (max-width: 576px) {
          .hero-title {
            font-size: 2.5rem;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
