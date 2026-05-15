"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Globe, Target, Cpu } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <h2 className="text-5xl font-black tracking-tight text-slate-950 uppercase">
            Not Your Average <br/><span className="text-red-600">University.</span>
          </h2>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[600px]">

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-slate-950 rounded-3xl p-10 flex flex-col justify-end relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent z-10"></div>

            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"></div>
            
            <div className="relative z-20">
              <Globe className="text-red-500 mb-4 h-12 w-12" />
              <h3 className="text-3xl font-bold text-white mb-3">Sponsored by ASIA Charitable Trust</h3>
              <p className="text-slate-400 max-w-md">Since 1965, successfully managing 17 colleges and 3 schools. Now bringing decades of excellence into the tech-driven future.</p>
            </div>
          </motion.div>


          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-red-600 rounded-3xl p-8 text-white flex flex-col justify-between hover:-translate-y-1 transition-transform"
          >
            <BrainCircuit className="h-10 w-10 text-red-200" />
            <div>
              <h3 className="text-2xl font-bold mb-2">Whole Brain Pedagogy</h3>
              <p className="text-red-100 text-sm">Empowering learners with future-proof technical skills molded with creative thinking.</p>
            </div>
          </motion.div>


          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-between hover:-translate-y-1 transition-transform shadow-sm"
          >
            <Target className="h-10 w-10 text-slate-900" />
            <div>
              <h3 className="text-2xl font-bold text-slate-950 mb-2">Interdisciplinary</h3>
              <p className="text-slate-600 text-sm">Connect, ideate and solve problems with diverse conceptual methods.</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 bg-slate-200 rounded-3xl p-8 flex items-center justify-between overflow-hidden relative"
          >
            <div className="relative z-10 max-w-sm">
              <Cpu className="h-10 w-10 text-slate-900 mb-6" />
              <h3 className="text-3xl font-bold text-slate-950 mb-2">Immersive Learning</h3>
              <p className="text-slate-700">Immediate exposure to real-life projects and industry collaborations to develop hands-on expertise.</p>
            </div>
            
            <div className="absolute right-[-10%] top-[-10%] opacity-10">
              <Cpu className="w-96 h-96 text-slate-900" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}