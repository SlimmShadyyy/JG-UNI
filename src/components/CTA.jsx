"use client";

import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-32 bg-black overflow-hidden flex items-center justify-center">
      
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=2000')] bg-cover bg-center opacity-10"></div>
      
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-red-900/30 blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-red-500 font-bold tracking-[0.3em] uppercase text-xs mb-6 block">
            Your Future Awaits
          </span>
          
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6">
            Ready to Choose <br />
            <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              Excellence?
            </span>
          </h2>
          
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-light mb-12">
            Join the next generation of innovators, leaders, and creators. Applications for the 2026-27 academic year are now open.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
            
          <button className="group flex items-center gap-4 px-10 py-5 bg-white text-black font-bold tracking-widest uppercase text-sm hover:bg-zinc-200 transition-all duration-500 rounded-none w-full sm:w-auto justify-center">
            Start Application
            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
          </button>
          
          
          <button className="group flex items-center gap-3 px-10 py-5 bg-transparent text-white font-medium tracking-widest uppercase text-sm border border-white/20 hover:border-white transition-all duration-300 rounded-none w-full sm:w-auto justify-center">
            <PhoneCall size={16} className="text-red-400 group-hover:text-white transition-colors" />
            Talk to Admissions
          </button>
        </motion.div>

      </div>
    </section>
  );
}
