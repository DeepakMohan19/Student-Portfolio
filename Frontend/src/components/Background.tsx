"use client";

import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Mesh Gradient */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, #bae6fd 0%, transparent 50%),
                            radial-gradient(circle at 80% 70%, #7dd3fc 0%, transparent 50%)`
        }}
      />
      
      {/* Animated Particles/Dots */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-multiply" />
      
      <div className="absolute inset-0 bg-grid-slate-900/[0.03] bg-[bottom_1px_center]" />
    </div>
  );
}
