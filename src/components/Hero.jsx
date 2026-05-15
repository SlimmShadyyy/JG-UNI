"use client";

import { motion } from "framer-motion";
import { MoveRight, Play } from "lucide-react";

export default function Hero() {
  
  const currentImage = "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2069";

  return (
    <section className="relative min-h-screen flex flex-col items-center pt-32 bg-black overflow-hidden">

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-red-900/20 rounded-[100%] blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center flex flex-col items-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="inline-flex items-center gap-3 uppercase tracking-[0.3em] text-xs font-semibold text-red-500 mb-8 px-5 py-2 rounded-full border border-red-500/20 bg-red-500/5 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
          Admissions Open 2026-27
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-[9rem] font-black tracking-tighter text-white leading-none mb-0">
            EXCELLENCE
          </h1>
          <h2 className="text-5xl md:text-8xl font-serif italic text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 pb-4 leading-tight">
            By Choice.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="max-w-2xl mx-auto mt-4"
        >
          <p className="text-lg md:text-xl text-zinc-400 font-light tracking-wide leading-relaxed mb-10">
            Gujarat's premier tech-driven institution. We engineer global leaders through immersive experiences and an uncompromising standard of education.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 items-center z-20"
        >
          <button className="group flex items-center gap-4 px-8 py-4 bg-white text-black font-bold tracking-widest uppercase text-sm hover:bg-zinc-200 transition-all duration-500 rounded-none">
            Begin Your Journey
            <MoveRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
          </button>
          
          <button className="group flex items-center gap-3 px-8 py-4 bg-transparent text-white font-medium tracking-widest uppercase text-sm hover:text-red-400 transition-all duration-300">
            <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-red-400 transition-colors">
              <Play size={14} className="ml-1" />
            </div>
            Experience Campus
          </button>
        </motion.div>

      </div>

      <motion.div
        initial={{ opacity: 0, y: 150 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-20 w-full max-w-6xl mx-auto px-6 z-10"
      >
        <div className="relative w-full h-[300px] md:h-[450px] rounded-t-3xl border-t border-l border-r border-white/10 bg-zinc-900 overflow-hidden shadow-[0_-20px_60px_rgba(220,38,38,0.15)] group">
          
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000 cursor-pointer"
            style={{ backgroundImage: `url(${currentImage})` }}
          ></div>
          
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent"></div>

          <div className="absolute top-6 left-6 px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-white text-[10px] font-mono tracking-widest uppercase flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            Innovation Lab View
          </div>
        </div>
      </motion.div>
      
    </section>
  );
}