
import React from 'react';
import { motion } from 'framer-motion';

const Launchpad: React.FC = () => {
  return (
    <section id="launchpad" className="py-32">
      <div className="max-w-6xl mx-auto px-4 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="max-w-xl"
          >
            <h2 className="mono text-cyan-400 text-xs mb-4 uppercase tracking-[0.4em] font-black">Module 03 // Execution</h2>
            <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 italic">Momentum is Manufactured.</h3>
          </motion.div>
          <div className="text-right hidden md:block">
            <div className="text-7xl font-black text-white/[0.03] select-none tracking-tighter">SHIPPING &gt; PLANNING</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-white/10 overflow-hidden">
          {/* Launchpad Card */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black p-12 lg:p-16 hover:bg-zinc-950 transition-colors group relative"
          >
            <h4 className="text-[10px] mono text-cyan-500 mb-4 uppercase font-black tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-500 animate-pulse" />
              SPRINT_READY
            </h4>
            <h5 className="text-4xl lg:text-5xl font-black mb-8 uppercase tracking-tighter leading-none">The Launchpad</h5>
            <p className="text-gray-400 mb-10 leading-relaxed">
              The Idea-to-Market Stack. We build your high-end Brand, Conversion Engine, and Investor Deck in <span className="text-white font-bold italic underline decoration-cyan-500 decoration-2">7 days</span>.
            </p>
            <div className="text-4xl font-black mb-10 tracking-tight italic">
              £199 <span className="text-xs text-gray-700 line-through not-italic ml-2">£850</span>
            </div>
            
            <div className="space-y-4 mb-12">
              {[
                { label: "VC-Grade Identity", value: "YES" },
                { label: "Conversion Engine", value: "YES" },
                { label: "Investment Blueprint", value: "YES" }
              ].map((spec, i) => (
                <div key={i} className="flex justify-between text-[10px] mono border-b border-white/5 pb-3">
                  <span className="text-gray-500 font-bold uppercase">{spec.label}</span>
                  <span className="text-cyan-500 font-black tracking-[0.2em]">{spec.value}</span>
                </div>
              ))}
            </div>
            <button className="w-full py-5 border border-cyan-500/50 text-cyan-500 hover:bg-cyan-500 hover:text-black transition uppercase font-black text-xs tracking-widest group-hover:scale-[1.02] duration-300">Secure Slot (3 Left)</button>
          </motion.div>

          {/* NagaVision Card */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-black p-12 lg:p-16 hover:bg-zinc-950 transition-colors group relative border-l border-white/10"
          >
            <h4 className="text-[10px] mono text-gray-600 mb-4 uppercase font-black tracking-widest">HEAVY_MACHINERY</h4>
            <h5 className="text-4xl lg:text-5xl font-black mb-8 uppercase tracking-tighter leading-none">NagaVision</h5>
            <p className="text-gray-400 mb-10 leading-relaxed">
              When execution risk is high, we deploy the factory. High-fidelity MVPs, enterprise platforms, and proprietary AI systems built by tactical experts.
            </p>
            
            <div className="text-[10px] mono text-gray-700 mb-10 uppercase tracking-[0.3em] font-black border-l-2 border-gray-800 pl-4 py-2">
              Reserved for Operating System graduates
            </div>
            
            <p className="text-xs text-gray-600 italic mb-12 leading-relaxed opacity-60">
              NagaVision is not a service; it is a strategic deployment of capability confirmed by Ellipsis OS diagnosis.
            </p>
            <button className="w-full py-5 bg-white/5 border border-white/10 text-gray-700 cursor-not-allowed uppercase font-black text-xs tracking-widest">Deployment Pending Diagnosis</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Launchpad;
