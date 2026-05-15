"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Briefcase, Scale, MonitorPlay } from "lucide-react";

const programs = [
  { title: "School of Engineering", desc: "B.Tech in CSE, AI & ML, Data Science", icon: Code, color: "bg-blue-50 text-blue-600" },
  { title: "School of Management", desc: "BBA, iMBA, Global Business", icon: Briefcase, color: "bg-orange-50 text-orange-600" },
  { title: "School of Law", desc: "LL.B, LL.M in Corporate & Cyber Law", icon: Scale, color: "bg-slate-100 text-slate-700" },
  { title: "School of Design & Tech", desc: "UI/UX, Game Design, Metaverse", icon: MonitorPlay, color: "bg-purple-50 text-purple-600" },
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Discover Our <span className="text-red-600">Programmes</span></h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Industry-aligned undergraduate and postgraduate programs designed to make you future-ready.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((prog, index) => {
            const Icon = prog.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden"
              >
 
 
                <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors duration-300 ${prog.color}`}>
                    <Icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-white transition-colors duration-300">
                    {prog.title}
                  </h3>
                  <p className="text-slate-600 mb-8 flex-grow group-hover:text-white/80 transition-colors duration-300">
                    {prog.desc}
                  </p>
                  
                  <div className="flex items-center text-red-600 font-semibold group-hover:text-white transition-colors duration-300">
                    Explore School <ArrowRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition-colors">
            View All Courses
          </button>
        </div>

      </div>
    </section>
  );
}