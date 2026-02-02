
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.9] mb-8 uppercase">
          WE DO NOT "HELP" FOUNDERS.
        </h1>
        <p className="text-xl md:text-4xl font-light text-gray-400 mb-12">
          We <span className="text-white font-bold italic">manufacture</span> readiness.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <motion.a
            href="#intake"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-cyan-500 text-black font-black px-12 py-5 uppercase tracking-tighter hover:bg-cyan-400 transition text-lg"
          >
            Initialize Diagnosis
          </motion.a>
        </div>
      </motion.div>
      
      <div className="absolute bottom-12 flex flex-col items-center gap-2 animate-bounce">
        <span className="mono text-[10px] text-gray-500 uppercase tracking-widest font-bold">Scroll to Enter System</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
