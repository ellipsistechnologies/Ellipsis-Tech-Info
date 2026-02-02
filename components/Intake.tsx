
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getStartupDiagnosis } from '../services/geminiService';
import { DiagnosisResult, VentureStage } from '../types';
import { Loader2, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

const Intake: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    stage: VentureStage.PRE_SEED,
    description: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description) return;
    
    setLoading(true);
    try {
      const diagnosis = await getStartupDiagnosis(formData.name, formData.stage, formData.description);
      setResult(diagnosis);
    } catch (error) {
      console.error("Diagnosis failed:", error);
      alert("System interruption. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="intake" className="min-h-screen py-24 flex items-center justify-center">
      <div className="max-w-4xl w-full px-4">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 uppercase">
            STOP PLANNING.<br />START SHIPPING.
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Enter the operating system. Let our diagnostic engine identify the structural gaps between your idea and market reality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Intake Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white/5 backdrop-blur-md border border-cyan-500/20 p-8 lg:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl pointer-events-none" />
            <h4 className="mono text-cyan-400 text-[10px] mb-8 uppercase tracking-widest font-black">System Intake Form // v4.0</h4>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className="block text-[10px] mono text-gray-500 uppercase mb-2 font-bold">Venture_Identity</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-cyan-500 transition placeholder:text-gray-700" 
                  placeholder="e.g. Acme AI"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] mono text-gray-500 uppercase mb-2 font-bold">Venture_Stage</label>
                <select 
                  value={formData.stage}
                  onChange={(e) => setFormData({...formData, stage: e.target.value as VentureStage})}
                  className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-cyan-500 transition appearance-none cursor-pointer"
                >
                  <option value={VentureStage.PRE_SEED} className="bg-zinc-900">Pre-Seed / Idea</option>
                  <option value={VentureStage.MVP} className="bg-zinc-900">MVP Built</option>
                  <option value={VentureStage.SCALING} className="bg-zinc-900">Scaling</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] mono text-gray-500 uppercase mb-2 font-bold">Core_Logic_Description</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 p-4 min-h-[120px] focus:outline-none focus:border-cyan-500 transition placeholder:text-gray-700 resize-none text-sm"
                  placeholder="What are you building and why will it win?"
                  required
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-cyan-500 text-black font-black py-4 uppercase tracking-[0.2em] hover:bg-cyan-400 transition disabled:opacity-50 flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Run Diagnosis
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Diagnosis Display */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 bg-zinc-900/50 border border-white/5"
                >
                  <div className="w-20 h-20 mb-6 relative">
                    <div className="absolute inset-0 border-2 border-cyan-500/20 rounded-full animate-ping" />
                    <div className="absolute inset-2 border-2 border-cyan-500/40 rounded-full animate-pulse" />
                    <Loader2 className="w-8 h-8 text-cyan-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin" />
                  </div>
                  <h5 className="mono text-cyan-400 text-sm mb-2 uppercase font-bold">Analyzing Structural Integrity</h5>
                  <p className="text-gray-500 text-xs">Simulating market headwinds and capital allocation models...</p>
                </motion.div>
              ) : result ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="h-full bg-zinc-900/50 border border-cyan-500/40 p-8 space-y-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h5 className="mono text-cyan-400 text-[10px] uppercase tracking-widest font-black">Analysis Complete</h5>
                      <h4 className="text-2xl font-black uppercase tracking-tighter mt-1">Readiness Score</h4>
                    </div>
                    <div className="text-5xl font-black text-cyan-400">{result.readinessScore}%</div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h6 className="flex items-center gap-2 text-[10px] mono text-red-400 uppercase font-black mb-3">
                        <AlertCircle className="w-3 h-3" />
                        Critical Structural Gaps
                      </h6>
                      <ul className="space-y-2">
                        {result.criticalGaps.map((gap, i) => (
                          <li key={i} className="text-xs text-gray-400 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-red-500/50 mt-1 flex-shrink-0" />
                            {gap}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h6 className="flex items-center gap-2 text-[10px] mono text-cyan-400 uppercase font-black mb-3">
                        <CheckCircle2 className="w-3 h-3" />
                        Strategic Verdict
                      </h6>
                      <p className="text-sm text-gray-300 italic leading-relaxed">
                        "{result.strategicVerdict}"
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={() => setResult(null)}
                    className="w-full mt-8 py-3 border border-white/10 hover:border-white/30 text-[10px] mono text-gray-500 uppercase tracking-widest font-black transition"
                  >
                    Reset System
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 bg-zinc-950/50 border border-white/5 border-dashed"
                >
                  <div className="text-gray-700 text-5xl font-black mb-6">READY?</div>
                  <p className="text-gray-600 text-xs uppercase mono tracking-widest">Awaiting System Input</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="mono text-[10px] text-gray-700 uppercase tracking-[0.3em] font-bold">
            Ellipsis Capital &copy; 2024 // London, UK // Capital + Capability
          </div>
          <div className="flex gap-6 mono text-[10px] text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-cyan-400 transition">Terms</a>
            <a href="#" className="hover:text-cyan-400 transition">Security</a>
            <a href="#" className="hover:text-cyan-400 transition">v4.0.2</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intake;
