import React from 'react';

const partners = [
  'WINTERMUTE', 'BNY MELLON', 'worldpay', 'VISA', 'BlackRock', 'Fidelity'
];

export default function Partners() {
  return (
    <section className="partners">
      <div className="container flex-between wrap">
        <div className="partner-label">
          <div className="label-icon">✨</div>
          <p>A Global network of <span>Partners!</span></p>
        </div>

        <div className="partner-logos flex">
          {partners.map((p, i) => (
            <div key={i} className="partner-logo">{p}</div>
          ))}
        </div>
      </div>

      <style>{`
        .partners {
          padding: 3rem 0;
          background: linear-gradient(135deg, #111827 0%, #1F2937 100%);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          overflow: hidden;
          position: relative;
        }
        
        .partners::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #FFD700, transparent);
        }
        
        .partner-label {
          display: flex;
          align-items: center;
          gap: 15px;
          min-width: fit-content;
        }
        
        .label-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #FFD700 0%, #F59E0B 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          box-shadow: 0 4px 15px rgba(234, 179, 8, 0.3);
        }
        
        .partner-label p {
          font-weight: 700;
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.9);
        }
        
        .partner-label span {
          color: #FFD700;
        }
        
        .partner-logos {
          gap: 4rem;
          flex-wrap: wrap;
        }
        
        .partner-logo {
          font-size: 1.4rem;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: rgba(255, 255, 255, 0.5);
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .partner-logo:hover {
          color: #FFD700;
          transform: translateY(-2px);
        }
        
        @media (max-width: 991px) {
          .container.wrap {
            flex-direction: column;
            gap: 2rem;
            text-align: center;
          }
          
          .partner-label {
            justify-content: center;
          }
          
          .partner-logos {
            justify-content: center;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
}
