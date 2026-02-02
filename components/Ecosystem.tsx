
import React from 'react';
import { motion } from 'framer-motion';

const Ecosystem: React.FC = () => {
  const layers = [
    {
      id: '01',
      title: 'Ellipsis Capital',
      desc: 'The trust layer. Attracting high-caliber founders and establishing authority through proven architectural systems.',
      active: false
    },
    {
      id: '02',
      title: 'Ellipsis OS',
      desc: 'The internal brain. Data-driven routing and gap diagnosis. Zero emotion. Maximum precision.',
      active: true
    },
    {
      id: '03',
      title: 'NagaVision',
      desc: 'The execution arm. Real assets, MVPs, and proprietary AI platforms. High-end deployment of raw capability.',
      active: false
    }
  ];

  return (
    <section id="os" className="py-32 items-center">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 uppercase">The Operating System.</h2>
          <p className="text-gray-500 mono uppercase tracking-[0.4em] text-xs font-bold">Three integrated layers of production</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {layers.map((layer, i) => (
            <motion.div 
              key={layer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-10 relative overflow-hidden group bg-white/5 border backdrop-blur-sm transition-colors duration-500 ${layer.active ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-white/10 hover:border-cyan-500/30'}`}
            >
              <div className="text-[10px] mono text-cyan-500 mb-8 uppercase font-black tracking-widest flex items-center gap-2">
                <span className={`w-2 h-2 ${layer.active ? 'bg-cyan-500' : 'bg-gray-800'}`} />
                LAYER_{layer.id}
              </div>
              <h4 className="text-3xl font-black mb-6 uppercase tracking-tight">{layer.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">{layer.desc}</p>
              
              <div className={`absolute bottom-0 left-0 w-full h-[3px] transition-all duration-500 ${layer.active ? 'bg-cyan-500' : 'bg-gray-800 group-hover:bg-cyan-500'}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;
