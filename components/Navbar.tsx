
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference">
      <div className="text-2xl font-black tracking-tighter">
        ELLIPSIS<span className="text-cyan-400">...</span>
      </div>
      <div className="hidden md:flex gap-8 mono text-[10px] uppercase tracking-[0.2em] font-bold">
        <a href="#philosophy" className="hover:text-cyan-400 transition">Philosophy</a>
        <a href="#forge" className="hover:text-cyan-400 transition">The Forge</a>
        <a href="#launchpad" className="hover:text-cyan-400 transition">Launchpad</a>
        <a href="#intake" className="hover:text-cyan-400 transition">Diagnosis</a>
      </div>
      <a 
        href="#intake" 
        className="px-5 py-2 border border-white text-[10px] mono hover:bg-white hover:text-black transition uppercase font-bold tracking-widest"
      >
        Intake
      </a>
    </nav>
  );
};

export default Navbar;
