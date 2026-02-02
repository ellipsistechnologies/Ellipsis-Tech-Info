
import React from 'react';
import Navbar from './components/Navbar';
import Background from './components/Background';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Ecosystem from './components/Ecosystem';
import Forge from './components/Forge';
import Launchpad from './components/Launchpad';
import Intake from './components/Intake';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar />
      
      <main>
        <Hero />
        <Philosophy />
        <Ecosystem />
        <Forge />
        <Launchpad />
        <Intake />
      </main>
      
      <footer className="py-12 px-6 flex justify-center opacity-30 select-none">
        <div className="text-[15vw] font-black tracking-tighter text-white leading-none whitespace-nowrap">
          ELLIPSIS...
        </div>
      </footer>
    </div>
  );
};

export default App;
