import React from 'react';
import { Shield, Zap, BarChart3, Globe, Coins, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Shield,
    title: "Advanced Security",
    description: "Military-grade encryption and multi-signature wallets protect your assets 24/7.",
    gradient: "linear-gradient(135deg, #38BDF8 0%, #818CF8 100%)",
    color: "#38BDF8"
  },
  {
    icon: Zap,
    title: "Fast Transactions",
    description: "Lightning-fast blockchain transactions with minimal fees and instant confirmations.",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #F97316 100%)",
    color: "#F59E0B"
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "Real-time insights and advanced analytics to track your portfolio performance.",
    gradient: "linear-gradient(135deg, #A78BFA 0%, #EC4899 100%)",
    color: "#A78BFA"
  },
  {
    icon: Globe,
    title: "Global Access",
    description: "Trade and invest from anywhere in the world with our decentralized platform.",
    gradient: "linear-gradient(135deg, #22D3EE 0%, #34D399 100%)",
    color: "#22D3EE"
  },
  {
    icon: Coins,
    title: "Staking Rewards",
    description: "Earn passive income through our flexible staking programs with high APY.",
    gradient: "linear-gradient(135deg, #34D399 0%, #10B981 100%)",
    color: "#34D399"
  },
  {
    icon: FileCheck,
    title: "Smart Contracts",
    description: "Audited and verified smart contracts ensuring transparency and security.",
    gradient: "linear-gradient(135deg, #F472B6 0%, #EC4899 100%)",
    color: "#F472B6"
  }
];

export default function Features() {
  return (
    <section id="features" className="features-section section-padding">
      <div className="container">
        <motion.div
          className="section-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge">✨ POWERFUL FEATURES</span>
          <h2 className="title">
            Everything You Need for <br />
            <span className="gradient-text">Crypto Success</span>
          </h2>
          <p className="subtitle mx-auto">
            Our platform combines cutting-edge technology with user-friendly design
            to deliver the ultimate crypto experience.
          </p>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <motion.div
                className="feature-icon-wrapper"
                style={{ background: feature.gradient }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <feature.icon size={28} color="white" />
              </motion.div>

              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>

              <motion.div
                className="feature-glow"
                style={{ background: feature.gradient }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .features-section {
          background: var(--bg-primary);
          position: relative;
        }

        .section-header {
          max-width: 700px;
          margin: 0 auto 4rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .feature-card {
          padding: 2.5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .feature-icon-wrapper {
          width: 72px;
          height: 72px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          box-shadow: var(--shadow-lg);
        }

        .feature-title {
          font-size: 1.375rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 1rem;
        }

        .feature-description {
          color: var(--text-secondary);
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .feature-glow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        @media (max-width: 991px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 576px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
