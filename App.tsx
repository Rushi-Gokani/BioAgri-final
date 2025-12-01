import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import CSR from './components/CSR';
import Sustainability from './components/Sustainability';
import Process from './components/Process';
import Videos from './components/Videos';
import ManagementTeam from './components/ManagementTeam';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Sustainability />
        <Videos />
        <ManagementTeam />
      </main>
      <Contact />
    </div>
  );
};

export default App;