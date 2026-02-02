
import React, { useEffect, useState, useRef } from 'react';

const Background: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const requestRef = useRef<number>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Calculate tilt based on mouse position relative to center
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const tiltX = (e.clientY - centerY) / centerY * 2; // max 2 degrees
      const tiltY = (e.clientX - centerX) / centerX * -2; // max 2 degrees
      setTilt({ x: tiltX, y: tiltY });
    };

    const handleScroll = () => {
      setScroll(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#0a0a0a] perspective-[1000px]">
      {/* 3D Container for Grids */}
      <div 
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.1)`,
        }}
      >
        {/* Deep Layer Grid */}
        <div 
          className="absolute inset-[-10%] opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #00f2ff 1px, transparent 1px),
              linear-gradient(to bottom, #00f2ff 1px, transparent 1px)
            `,
            backgroundSize: '120px 120px',
            transform: `translateY(${scroll * 0.05}px)`
          }}
        />
        
        {/* Primary Blueprint Grid */}
        <div 
          className="absolute inset-[-10%] opacity-[0.1]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0, 242, 255, 0.2) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 242, 255, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: `translateY(${scroll * 0.15}px)`
          }}
        />

        {/* Floating Data Nodes (Fixed Positions but move with 3D tilt) */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-cyan-500/20"
              style={{
                top: `${20 + i * 15}%`,
                left: `${10 + (i * 17) % 80}%`,
                boxShadow: '0 0 10px rgba(0, 242, 255, 0.5)',
              }}
            >
              <div className="absolute top-2 left-2 mono text-[6px] text-cyan-500/40 uppercase whitespace-nowrap">
                NODE_REF_0x{i}F{i+1} <br/>
                STATUS: ACTIVE
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Scroll Scanning Line */}
      <div 
        className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent shadow-[0_0_15px_rgba(0,242,255,0.3)]"
        style={{
          top: `${(scroll % window.innerHeight)}px`,
          opacity: 0.5
        }}
      />

      {/* Interactive Cursor Glow (Top Layer) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 242, 255, 0.06), transparent 80%)`
        }}
      />

      {/* Vignette & Gradient Fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />
      <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]" />
    </div>
  );
};

export default Background;
