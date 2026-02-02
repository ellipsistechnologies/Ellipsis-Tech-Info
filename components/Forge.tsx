
import React from 'react';
import { motion } from 'framer-motion';

const Forge: React.FC = () => {
  return (
    <section id="forge" className="py-32 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-24">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="mono text-cyan-400 text-xs mb-4 uppercase tracking-[0.4em] font-black"
          >
            Module 02 // The Forge
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black mb-8 uppercase tracking-tighter"
          >
            Where Confusion Dies.
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-xl max-w-2xl leading-relaxed"
          >
            We strip away noise and kill false confidence before it kills your company. No fluff. Only hardware.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Spark Tier */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="p-10 border border-white/5 hover:border-white/20 transition-all bg-zinc-900/30 group"
          >
            <div className="flex justify-between items-start mb-12">
              <div>
                <h4 className="text-4xl font-black uppercase italic mb-1">Spark</h4>
                <p className="mono text-[10px] text-gray-500 uppercase tracking-widest font-bold">The Baseline Infrastructure</p>
              </div>
              <div className="text-3xl font-black italic">£0<span className="text-[10px] text-gray-600 uppercase not-italic">/mo</span></div>
            </div>
            <ul className="space-y-4 mb-12 text-gray-400">
              {["10 Steps to Startup Blueprint", "Fortnightly System Logs", "Base Community Node", "Founder Survival Pack"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-xs font-bold uppercase tracking-wide">
                  <span className="w-1.5 h-1.5 bg-cyan-500/30 group-hover:bg-cyan-500 transition-colors" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-5 border border-white/10 hover:bg-white hover:text-black transition uppercase mono text-[10px] tracking-[0.3em] font-black">Initialize</button>
          </motion.div>

          {/* Inferno Tier */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-10 border-2 border-cyan-500 relative bg-cyan-500/5 group"
          >
            <div className="absolute -top-4 right-8 bg-cyan-500 text-black px-4 py-1 text-[9px] mono font-black uppercase tracking-widest">Recommended</div>
            <div className="flex justify-between items-start mb-12">
              <div>
                <h4 className="text-4xl font-black uppercase italic text-cyan-400 mb-1">Inferno</h4>
                <p className="mono text-[10px] text-cyan-600 uppercase tracking-widest font-bold">The Momentum Engine</p>
              </div>
              <div className="text-3xl font-black italic text-cyan-400">£9.99<span className="text-[10px] text-cyan-800 uppercase not-italic">/mo</span></div>
            </div>
            <ul className="space-y-4 mb-12 text-gray-300">
              {["VC-Grade Deck Synthesizer", "Direct Investor Q&A Nodes", "Monthly Production Sprints", "Priority Launchpad Slots"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-xs font-bold uppercase tracking-wide">
                  <span className="w-1.5 h-1.5 bg-cyan-500" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-5 bg-cyan-500 text-black font-black hover:bg-cyan-400 transition uppercase mono text-[10px] tracking-[0.3em]">Engage Reactor</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Forge;
