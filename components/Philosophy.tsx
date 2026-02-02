
import React from 'react';
import { motion } from 'framer-motion';

const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 bg-black/50">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="mono text-cyan-400 text-xs mb-4 uppercase tracking-[0.4em] font-black">Protocol 01 // Philosophy</h2>
          <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 uppercase leading-[1.1]">The Distance Between Ambition and Outcome is Structure.</h3>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>
              Founders don't fail because they lack ideas. They fail because they lack systems, clarity, and execution leverage. Money without capability just increases the speed at which you burn.
            </p>
            <p>
              We reject "VC theatre," hype cycles, and vibes-based investing. We build, we observe, and only then do we decide. We are not a fund; we are a manufacturing plant for success.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-square bg-white/5 backdrop-blur-md p-12 flex flex-col justify-center border-l-[6px] border-l-cyan-500 shadow-2xl">
            <div className="text-xs mono text-cyan-400 mb-6 uppercase tracking-widest font-black">The Mantra</div>
            <div className="text-5xl md:text-6xl font-black mb-8 tracking-tighter uppercase leading-none italic">
              "SYSTEMS OVER SURVIVAL."
            </div>
            <p className="mono text-gray-300 text-xl leading-relaxed">
              Capital follows progress.<br />
              Capability creates progress.<br />
              Systems create capability.
            </p>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 border-t border-r border-cyan-500/20" />
          <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b border-l border-cyan-500/20" />
        </motion.div>
      </div>
    </section>
  );
};

export default Philosophy;
