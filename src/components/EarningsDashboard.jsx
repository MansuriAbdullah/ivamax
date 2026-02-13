import React from 'react';
import { motion } from 'framer-motion';
import { Settings, BarChart3, TrendingUp } from 'lucide-react';

export default function EarningsDashboard() {
    return (
        <section className="earnings-dashboard section-padding">
            <div className="container grid split-grid-large">
                <div className="content">
                    <span className="badge-pill bg-gold">JOIN THE MOVEMENT</span>
                    <h2 className="title">
                        Major In Community Using <br />
                        <span className="text-gold">IVAMAX Crypto Bank.</span> <br />
                        You can, too.
                    </h2>

                    <button className="btn btn-primary mt-8">
                        Join the Network <svg style={{ width: 20 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
                    </button>

                    <div className="stats-row flex-between">
                        <div className="stat">
                            <h3>45K+</h3>
                            <p>Active Users</p>
                        </div>
                        <div className="stat">
                            <h3>$500M+</h3>
                            <p>Total Volume</p>
                        </div>
                    </div>
                </div>

                <div className="visual">
                    <motion.div
                        className="mockup-layered"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Layer 1 - Background Card */}
                        <div className="card-bg-layer layer-1"></div>

                        {/* Layer 2 - Main Dashboard Card */}
                        <div className="card-main">
                            <div className="card-header-gold">
                                <div className="flex-between mb-4">
                                    <span className="text-white-opacity">Ivamax Crypto Bank</span>
                                    <Settings size={18} color="rgba(255,255,255,0.7)" />
                                </div>
                                <h4 className="text-white">Income Dashboard</h4>
                                <div className="balance-block">
                                    <p className="text-white-opacity text-sm">Total Balance</p>
                                    <h2 className="text-white text-3xl font-bold">$3,221.00</h2>
                                </div>
                            </div>

                            <div className="card-body">
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="info-box bg-green-light">
                                        <p className="text-green text-xs font-bold">ROI</p>
                                        <h4 className="text-green text-lg font-bold">$844.00</h4>
                                    </div>
                                    <div className="info-box bg-yellow-light">
                                        <p className="text-yellow text-xs font-bold">STAKED</p>
                                        <h4 className="text-yellow text-lg font-bold">$2,377</h4>
                                    </div>
                                </div>

                                <div className="progress-section mb-6">
                                    <div className="flex-between mb-2">
                                        <span className="text-xs font-bold">Monthly Goal</span>
                                        <span className="text-xs font-bold text-yellow">78%</span>
                                    </div>
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: '78%' }}></div>
                                    </div>
                                </div>

                                <div className="list-items">
                                    <div className="list-item flex-between">
                                        <div className="flex gap-3">
                                            <div className="icon-circle bg-green-light text-green"><TrendingUp size={14} /></div>
                                            <div>
                                                <p className="text-xs font-bold">Deposit</p>
                                                <span className="text-tiny text-gray">Today</span>
                                            </div>
                                        </div>
                                        <span className="text-green font-bold text-sm">+$500.00</span>
                                    </div>

                                    <div className="list-item flex-between">
                                        <div className="flex gap-3">
                                            <div className="icon-circle bg-red-light text-red"><BarChart3 size={14} /></div>
                                            <div>
                                                <p className="text-xs font-bold">Withdraw</p>
                                                <span className="text-tiny text-gray">Yesterday</span>
                                            </div>
                                        </div>
                                        <span className="text-red font-bold text-sm">-$200.00</span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <style>{`
          .split-grid-large {
             grid-template-columns: 1fr 1fr;
             gap: 6rem;
             align-items: center;
          }
          .title {
             font-size: 3.5rem;
             font-weight: 800;
             line-height: 1.1;
             margin-bottom: 2rem;
             color: #111;
          }
          .text-gold { color: #CF9F08; }
          .bg-gold { background: #FFFBEB; color: #B45309; border-color: #FEF3C7; }
          
          .stats-row {
             margin-top: 5rem;
             gap: 4rem; 
             justify-content: flex-start;
          }
          .stat h3 {
             font-size: 2.5rem;
             font-weight: 800;
             color: #CF9F08;
          }
          .stat p { font-size: 1rem; color: #666; font-weight: 600; }

          .mockup-layered { 
             position: relative;
             width: 360px;
             margin: 0 auto;
          }
          .card-bg-layer {
             position: absolute;
             top: 20px;
             left: -40px;
             right: -40px;
             height: 100%;
             background: #111;
             border-radius: 40px;
             z-index: 1;
             opacity: 0.05;
             transform: scale(0.95);
          }
          
          .card-main {
             background: #fff;
             border-radius: 32px;
             overflow: hidden;
             box-shadow: 0 30px 60px -12px rgba(0,0,0,0.1);
             position: relative;
             z-index: 2;
             border: 8px solid #111;
          }
          
          .card-header-gold {
             background: #CF9F08;
             padding: 2rem;
             color: #fff;
          }
          .text-white-opacity { color: rgba(255,255,255,0.8); }
          .text-white { color: #fff; }
          .text-3xl { font-size: 2rem; margin-top: 4px; }
          
          .card-body {
             padding: 2rem;
          }
          
          .bg-green-light { background: #DCFCE7; }
          .text-green { color: #16A34A; }
          .bg-yellow-light { background: #FEF9C3; }
          .text-yellow { color: #CA8A04; }
          .bg-red-light { background: #FEE2E2; }
          .text-red { color: #EF4444; }
          
          .info-box {
             padding: 1rem;
             border-radius: 12px;
             text-align: center;
          }
          
          .progress-bar {
             height: 8px;
             background: #F3F4F6;
             border-radius: 4px;
             overflow: hidden;
          }
          .progress-fill {
             height: 100%;
             background: #CF9F08;
             border-radius: 4px;
          }
          
          .list-items {
             display: flex;
             flex-direction: column;
             gap: 1.25rem;
          } 
          .icon-circle {
             width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          }
          .text-tiny { font-size: 10px; }
          .text-gray { color: #9CA3AF; }

          @media (max-width: 991px) {
             .split-grid-large { grid-template-columns: 1fr; text-align: center; }
             .visual { margin-top: 4rem; }
             .stats-row { justify-content: center; }
          }
       `}</style>
        </section>
    );
}
