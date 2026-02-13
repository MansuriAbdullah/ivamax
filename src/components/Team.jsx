import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Github } from 'lucide-react';

const teamMembers = [
    {
        name: 'Alex Thompson',
        role: 'CEO & Founder',
        image: '👨‍💼',
        bio: 'Blockchain expert with 10+ years in fintech',
        social: {
            linkedin: '#',
            twitter: '#',
            github: '#'
        },
        gradient: 'linear-gradient(135deg, #38BDF8 0%, #818CF8 100%)'
    },
    {
        name: 'Sarah Chen',
        role: 'CTO',
        image: '👩‍💻',
        bio: 'Former Google engineer, blockchain architect',
        social: {
            linkedin: '#',
            twitter: '#',
            github: '#'
        },
        gradient: 'linear-gradient(135deg, #A78BFA 0%, #EC4899 100%)'
    },
    {
        name: 'Michael Rodriguez',
        role: 'Head of Marketing',
        image: '👨‍🎨',
        bio: 'Growth hacker with crypto marketing expertise',
        social: {
            linkedin: '#',
            twitter: '#'
        },
        gradient: 'linear-gradient(135deg, #F472B6 0%, #FB923C 100%)'
    },
    {
        name: 'Emily Watson',
        role: 'Lead Developer',
        image: '👩‍🔬',
        bio: 'Smart contract specialist, security expert',
        social: {
            linkedin: '#',
            twitter: '#',
            github: '#'
        },
        gradient: 'linear-gradient(135deg, #22D3EE 0%, #34D399 100%)'
    }
];

export default function Team() {
    return (
        <section id="team" className="team-section section-padding">
            <div className="container">
                <motion.div
                    className="section-header text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="badge">👥 OUR TEAM</span>
                    <h2 className="title">
                        Meet the Experts <br />
                        <span className="gradient-text">Behind IVAMAX</span>
                    </h2>
                    <p className="subtitle mx-auto">
                        A diverse team of blockchain experts, developers, and innovators
                        committed to revolutionizing DeFi.
                    </p>
                </motion.div>

                <div className="team-grid">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            className="team-card glass-card"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -12 }}
                        >
                            <motion.div
                                className="member-image-wrapper"
                                whileHover={{ scale: 1.1 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <div className="member-image" style={{ background: member.gradient }}>
                                    <span className="emoji">{member.image}</span>
                                </div>
                                <div className="image-glow" style={{ background: member.gradient }} />
                            </motion.div>

                            <div className="member-info">
                                <h3 className="member-name">{member.name}</h3>
                                <span className="member-role">{member.role}</span>
                                <p className="member-bio">{member.bio}</p>
                            </div>

                            <div className="member-social">
                                {member.social.linkedin && (
                                    <motion.a
                                        href={member.social.linkedin}
                                        className="social-link"
                                        whileHover={{ scale: 1.2, y: -3 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Linkedin size={18} />
                                    </motion.a>
                                )}
                                {member.social.twitter && (
                                    <motion.a
                                        href={member.social.twitter}
                                        className="social-link"
                                        whileHover={{ scale: 1.2, y: -3 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Twitter size={18} />
                                    </motion.a>
                                )}
                                {member.social.github && (
                                    <motion.a
                                        href={member.social.github}
                                        className="social-link"
                                        whileHover={{ scale: 1.2, y: -3 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Github size={18} />
                                    </motion.a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        .team-section {
          background: var(--bg-secondary);
          position: relative;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          margin-top: 4rem;
        }

        .team-card {
          padding: 2.5rem 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .member-image-wrapper {
          position: relative;
          margin-bottom: 1.5rem;
          display: inline-block;
        }

        .member-image {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          box-shadow: var(--shadow-lg);
          position: relative;
          z-index: 2;
          border: 4px solid white;
        }

        .emoji {
          font-size: 3.5rem;
        }

        .image-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 140px;
          height: 140px;
          border-radius: 50%;
          opacity: 0;
          filter: blur(20px);
          transition: opacity 0.3s ease;
          z-index: 1;
        }

        .team-card:hover .image-glow {
          opacity: 0.3;
        }

        .member-info {
          margin-bottom: 1.5rem;
        }

        .member-name {
          font-size: 1.375rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .member-role {
          display: block;
          font-size: 0.95rem;
          color: var(--text-secondary);
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .member-bio {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        .member-social {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(0, 0, 0, 0.05);
        }

        .social-link {
          width: 40px;
          height: 40px;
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
          background: var(--gradient-blue);
          color: white;
          box-shadow: var(--shadow-md);
        }

        @media (max-width: 991px) {
          .team-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 576px) {
          .team-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </section>
    );
}
