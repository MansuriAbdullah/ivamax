import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Facebook, Instagram, Send, Youtube, ArrowUp } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="logo-wrapper">
              <Logo color="#38BDF8" />
            </div>
            <p className="brand-description">
              Building the future of decentralized finance with innovative blockchain
              solutions and transparent operations.
            </p>
            <div className="social-links">
              {[
                { Icon: Twitter, color: '#1DA1F2' },
                { Icon: Facebook, color: '#1877F2' },
                { Icon: Instagram, color: '#E4405F' },
                { Icon: Send, color: '#0088cc' },
                { Icon: Youtube, color: '#FF0000' }
              ].map(({ Icon, color }, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="social-link"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ '--hover-color': color }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4>Platform</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#tokenomics">Tokenomics</a></li>
              <li><a href="#roadmap">Roadmap</a></li>
              <li><a href="#team">Team</a></li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Whitepaper</a></li>
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press Kit</a></li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-newsletter"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h4>Newsletter</h4>
            <p>Subscribe to get the latest updates and news.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email" />
              <button className="btn btn-gradient">
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © 2026 IVAMAX. All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <span className="divider">•</span>
            <a href="#">Terms of Service</a>
            <span className="divider">•</span>
            <a href="#">Cookie Policy</a>
          </div>
        </div>

        <motion.button
          className="scroll-top"
          onClick={scrollToTop}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <ArrowUp size={20} />
        </motion.button>
      </div>

      <style>{`
        .footer {
          background: var(--bg-primary);
          border-top: 1px solid rgba(0, 0, 0, 0.05);
          padding: 80px 0 40px;
          position: relative;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr 1.5fr;
          gap: 3rem;
          margin-bottom: 4rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .footer-brand {
          max-width: 320px;
        }

        .logo-wrapper {
          margin-bottom: 1.5rem;
        }

        .brand-description {
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }

        .social-links {
          display: flex;
          gap: 0.75rem;
        }

        .social-link {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(0, 0, 0, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          transition: var(--transition-base);
          box-shadow: var(--shadow-sm);
        }

        .social-link:hover {
          background: var(--hover-color);
          color: white;
          box-shadow: var(--shadow-md);
        }

        .footer-links h4 {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
        }

        .footer-links ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 0.75rem;
        }

        .footer-links a {
          color: var(--text-secondary);
          font-size: 0.95rem;
          transition: var(--transition-base);
        }

        .footer-links a:hover {
          color: var(--sky-blue);
          padding-left: 5px;
        }

        .footer-newsletter h4 {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.75rem;
        }

        .footer-newsletter p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-bottom: 1rem;
          line-height: 1.6;
        }

        .newsletter-form {
          display: flex;
          gap: 0.5rem;
        }

        .newsletter-form input {
          flex: 1;
          padding: 0.75rem 1rem;
          border: 2px solid rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          font-size: 0.9rem;
          font-family: 'Inter', sans-serif;
          background: rgba(255, 255, 255, 0.8);
          color: var(--text-primary);
          outline: none;
          transition: var(--transition-base);
        }

        .newsletter-form input:focus {
          border-color: var(--sky-blue);
          background: white;
        }

        .newsletter-form button {
          padding: 0.75rem 1rem;
          flex-shrink: 0;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .copyright {
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .footer-legal {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .footer-legal a {
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: var(--transition-base);
        }

        .footer-legal a:hover {
          color: var(--sky-blue);
        }

        .divider {
          color: var(--text-muted);
        }

        .scroll-top {
          position: absolute;
          top: -25px;
          right: 2rem;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--gradient-blue);
          color: white;
          border: none;
          cursor: pointer;
          box-shadow: var(--shadow-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-base);
        }

        .scroll-top:hover {
          box-shadow: var(--shadow-glow-blue);
        }

        @media (max-width: 991px) {
          .footer-top {
            grid-template-columns: repeat(2, 1fr);
          }

          .footer-brand {
            grid-column: 1 / -1;
            max-width: 100%;
          }
        }

        @media (max-width: 576px) {
          .footer-top {
            grid-template-columns: 1fr;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }

          .scroll-top {
            right: 50%;
            transform: translateX(50%);
          }
        }
      `}</style>
    </footer>
  );
}
