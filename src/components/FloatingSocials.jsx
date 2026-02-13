import React from 'react';
import { Facebook, Instagram, Send, Twitter, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingSocials() {
  const [isVisible, setIsVisible] = React.useState(true);

  if (!isVisible) return null;

  const socials = [
    { Icon: Facebook, color: '#1877F2', label: 'Facebook' },
    { Icon: Instagram, color: '#E4405F', label: 'Instagram' },
    { Icon: Send, color: '#0088cc', label: 'Telegram' },
    { Icon: Twitter, color: '#1DA1F2', label: 'Twitter' }
  ];

  return (
    <motion.div
      className="floating-socials"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <button className="close-btn" onClick={() => setIsVisible(false)}>
        <X size={14} />
      </button>
      <div className="social-list">
        {socials.map(({ Icon, color, label }, index) => (
          <motion.a
            key={label}
            href="#"
            className="s-link"
            style={{ '--hover-color': color }}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.95 }}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1 + index * 0.1 }}
          >
            <Icon size={20} />
          </motion.a>
        ))}
      </div>

      <style>{`
        .floating-socials {
          position: fixed;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 100;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
        }
        
        .close-btn {
          width: 28px;
          height: 28px;
          background: linear-gradient(135deg, #F472B6 0%, #EC4899 100%);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          box-shadow: var(--shadow-md);
          margin-bottom: -10px;
          margin-right: -8px;
          position: relative;
          z-index: 2;
          transition: var(--transition-base);
        }
        
        .close-btn:hover {
          transform: scale(1.1);
          box-shadow: var(--shadow-lg);
        }
        
        .social-list {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          padding: 15px 12px;
          border-radius: 50px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          box-shadow: var(--shadow-lg);
          border: 1px solid rgba(255, 255, 255, 0.5);
        }
        
        .s-link {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: var(--transition-base);
          box-shadow: var(--shadow-sm);
        }
        
        .s-link:hover {
          color: white;
          background: var(--hover-color);
          box-shadow: var(--shadow-md);
        }

        @media (max-width: 768px) {
          .floating-socials {
            display: none;
          }
        }
      `}</style>
    </motion.div>
  );
}
