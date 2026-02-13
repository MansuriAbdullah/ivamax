import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send, MapPin, Phone } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [focusedField, setFocusedField] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Add your form submission logic here
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact" className="contact-section section-padding">
            <div className="container">
                <motion.div
                    className="section-header text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="badge">📧 CONTACT US</span>
                    <h2 className="title">
                        Get in Touch <br />
                        <span className="gradient-text">We'd Love to Hear From You</span>
                    </h2>
                    <p className="subtitle mx-auto">
                        Have questions or need support? Our team is here to help you succeed
                        in your crypto journey.
                    </p>
                </motion.div>

                <div className="contact-grid">
                    {/* Contact Info */}
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="info-title">Let's Connect</h3>
                        <p className="info-description">
                            Reach out to us through any of these channels or fill out the form,
                            and we'll get back to you within 24 hours.
                        </p>

                        <div className="info-items">
                            <motion.div
                                className="info-item glass-card"
                                whileHover={{ x: 5 }}
                            >
                                <div className="info-icon" style={{ background: 'var(--gradient-blue)' }}>
                                    <Mail size={20} color="white" />
                                </div>
                                <div className="info-content">
                                    <span className="info-label">Email</span>
                                    <span className="info-value">support@ivamax.com</span>
                                </div>
                            </motion.div>

                            <motion.div
                                className="info-item glass-card"
                                whileHover={{ x: 5 }}
                            >
                                <div className="info-icon" style={{ background: 'var(--gradient-purple)' }}>
                                    <Phone size={20} color="white" />
                                </div>
                                <div className="info-content">
                                    <span className="info-label">Phone</span>
                                    <span className="info-value">+1 (555) 123-4567</span>
                                </div>
                            </motion.div>

                            <motion.div
                                className="info-item glass-card"
                                whileHover={{ x: 5 }}
                            >
                                <div className="info-icon" style={{ background: 'var(--gradient-cyan)' }}>
                                    <MapPin size={20} color="white" />
                                </div>
                                <div className="info-content">
                                    <span className="info-label">Location</span>
                                    <span className="info-value">San Francisco, CA</span>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        className="contact-form-wrapper"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <form className="contact-form glass-card" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <motion.input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField('name')}
                                    onBlur={() => setFocusedField('')}
                                    className={focusedField === 'name' ? 'focused' : ''}
                                    placeholder="John Doe"
                                    required
                                    whileFocus={{ scale: 1.01 }}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <motion.input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField('email')}
                                    onBlur={() => setFocusedField('')}
                                    className={focusedField === 'email' ? 'focused' : ''}
                                    placeholder="john@example.com"
                                    required
                                    whileFocus={{ scale: 1.01 }}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <motion.textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField('message')}
                                    onBlur={() => setFocusedField('')}
                                    className={focusedField === 'message' ? 'focused' : ''}
                                    placeholder="Tell us how we can help you..."
                                    rows="5"
                                    required
                                    whileFocus={{ scale: 1.01 }}
                                />
                            </div>

                            <motion.button
                                type="submit"
                                className="btn btn-gradient submit-btn"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Send Message <Send size={18} />
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>

            <style>{`
        .contact-section {
          background: var(--bg-secondary);
          position: relative;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 4rem;
          margin-top: 4rem;
          align-items: start;
        }

        .contact-info {
          position: sticky;
          top: 120px;
        }

        .info-title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 1rem;
        }

        .info-description {
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 2rem;
          font-size: 1.05rem;
        }

        .info-items {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem;
          transition: var(--transition-base);
        }

        .info-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
          flex-shrink: 0;
        }

        .info-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .info-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .info-value {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .contact-form {
          padding: 2.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 1rem 1.25rem;
          border: 2px solid rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          font-size: 1rem;
          font-family: 'Inter', sans-serif;
          background: rgba(255, 255, 255, 0.8);
          color: var(--text-primary);
          transition: var(--transition-base);
          outline: none;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group input.focused,
        .form-group textarea.focused {
          border-color: var(--sky-blue);
          background: white;
          box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.1);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 120px;
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: var(--text-muted);
        }

        .submit-btn {
          width: 100%;
          padding: 1.125rem 2rem;
          font-size: 1.05rem;
        }

        @media (max-width: 991px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .contact-info {
            position: static;
          }
        }
      `}</style>
        </section>
    );
}
