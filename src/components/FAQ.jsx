import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: 'What is IVAMAX and how does it work?',
        answer: 'IVAMAX is a decentralized finance (DeFi) platform that allows users to stake USDT and earn passive income through secure blockchain protocols. Our platform combines advanced security features with user-friendly design to make crypto investing accessible to everyone.'
    },
    {
        question: 'How do I start investing with IVAMAX?',
        answer: 'Getting started is easy! Simply connect your wallet, deposit USDT into one of our secure pools, and start earning daily rewards immediately. Our platform supports major wallets like MetaMask, Trust Wallet, and more.'
    },
    {
        question: 'Is my investment safe and secure?',
        answer: 'Yes! We use military-grade encryption, multi-signature wallets, and audited smart contracts to ensure your assets are protected 24/7. Our platform has been audited by leading blockchain security firms.'
    },
    {
        question: 'What are the fees and minimum investment?',
        answer: 'IVAMAX charges a competitive 2% platform fee on earnings. The minimum investment is just $100 USDT, making it accessible for investors of all levels. There are no hidden fees or withdrawal charges.'
    },
    {
        question: 'Can I withdraw my funds anytime?',
        answer: 'Absolutely! Our flexible withdrawal policy allows you to access your funds and rewards whenever you need them. Most withdrawals are processed within 24 hours with no lock-in periods.'
    },
    {
        question: 'What makes IVAMAX different from other platforms?',
        answer: 'IVAMAX stands out with transparent operations, higher APY rates, advanced analytics, global accessibility, and a strong community. We combine cutting-edge technology with exceptional user experience.'
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="faq" className="faq-section section-padding">
            <div className="container">
                <motion.div
                    className="section-header text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="badge">❓ FAQ</span>
                    <h2 className="title">
                        Frequently Asked <br />
                        <span className="gradient-text">Questions</span>
                    </h2>
                    <p className="subtitle mx-auto">
                        Everything you need to know about IVAMAX and how to get started
                        with your crypto journey.
                    </p>
                </motion.div>

                <div className="faq-container">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="faq-item glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <motion.button
                                className="faq-question"
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                whileHover={{ x: 5 }}
                            >
                                <span className="question-text">{faq.question}</span>
                                <motion.div
                                    className="question-icon"
                                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {openIndex === index ? (
                                        <Minus size={20} />
                                    ) : (
                                        <Plus size={20} />
                                    )}
                                </motion.div>
                            </motion.button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        className="faq-answer"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <p>{faq.answer}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="faq-cta"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                >
                    <h3>Still have questions?</h3>
                    <p>Our support team is here to help you 24/7</p>
                    <button className="btn btn-gradient">Contact Support</button>
                </motion.div>
            </div>

            <style>{`
        .faq-section {
          background: var(--bg-primary);
          position: relative;
        }

        .faq-container {
          max-width: 800px;
          margin: 4rem auto 0;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .faq-item {
          padding: 0;
          overflow: hidden;
          transition: var(--transition-base);
        }

        .faq-item:hover {
          transform: translateY(-2px);
        }

        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.75rem 2rem;
          background: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
          transition: var(--transition-base);
        }

        .question-text {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--text-primary);
          flex: 1;
          padding-right: 1rem;
        }

        .question-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--gradient-blue);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: var(--shadow-sm);
        }

        .faq-answer {
          overflow: hidden;
        }

        .faq-answer p {
          padding: 0 2rem 1.75rem;
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 1rem;
        }

        .faq-cta {
          text-align: center;
          margin-top: 4rem;
          padding: 3rem;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(20px);
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow: var(--shadow-lg);
        }

        .faq-cta h3 {
          font-size: 1.875rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .faq-cta p {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          font-size: 1.125rem;
        }

        @media (max-width: 768px) {
          .question-text {
            font-size: 1rem;
          }

          .faq-question {
            padding: 1.5rem;
          }

          .faq-answer p {
            padding: 0 1.5rem 1.5rem;
            font-size: 0.95rem;
          }
        }
      `}</style>
        </section>
    );
}
