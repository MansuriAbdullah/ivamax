import React from 'react';
import Navbar from './components/Navbar.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Features from './components/Features.jsx';
import Tokenomics from './components/Tokenomics.jsx';
import Roadmap from './components/Roadmap.jsx';
import Team from './components/Team.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import FloatingSocials from './components/FloatingSocials.jsx';

function App() {
  return (
    <div className="app">
      <ScrollProgress />
      <Navbar />
      <FloatingSocials />
      <main>
        <Hero />
        <About />
        <Features />
        <Tokenomics />
        <Roadmap />
        <Team />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
