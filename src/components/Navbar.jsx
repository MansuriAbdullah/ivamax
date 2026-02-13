import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container flex-between">
        <div className="logo-wrapper">
          <Logo color={scrolled ? "#38BDF8" : "#A78BFA"} />
        </div>

        <div className={`nav-links flex ${isOpen ? 'active' : ''}`}>
          <a href="#features">Features</a>
          <a href="#tokenomics">Tokenomics</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#team">Team</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="nav-actions flex-center" style={{ gap: '1rem' }}>
          <a href="/login" className="login-link">Login</a>
          <button className="btn btn-gradient">
            Get Started
          </button>
        </div>

        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X color="#1E293B" /> : <Menu color="#1E293B" />}
        </button>
      </div>

      <style>{`
        .navbar {
          padding: 1.5rem 0;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.5);
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.95);
          box-shadow: var(--shadow-md);
          padding: 1rem 0;
        }
        
        .logo-wrapper {
          display: flex;
          align-items: center;
        }
        
        .nav-links {
          gap: 2.5rem;
        }
        
        .nav-links a {
          color: var(--text-primary);
          font-weight: 600;
          font-size: 0.95rem;
          transition: var(--transition-base);
          position: relative;
        }
        
        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--gradient-blue);
          transition: width 0.3s ease;
        }
        
        .nav-links a:hover {
          color: var(--sky-blue);
        }
        
        .nav-links a:hover::after {
          width: 100%;
        }
        
        .login-link {
          font-weight: 600;
          color: var(--text-primary);
          transition: var(--transition-base);
        }
        
        .login-link:hover {
          color: var(--purple);
        }
        
        .menu-toggle {
          display: none;
          background: transparent;
          border: none;
          cursor: pointer;
        }

        @media (max-width: 991px) {
          .nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 2rem;
            text-align: center;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            gap: 1.5rem;
            box-shadow: var(--shadow-lg);
          }
          
          .nav-links a::after {
            display: none;
          }
          
          .nav-links.active {
            display: flex;
          }
          
          .nav-actions {
            display: none;
          }
          
          .menu-toggle {
            display: block;
          }
        }
      `}</style>
    </nav>
  );
}
