"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer",
    text: "At JG, we were given a nurturing environment where we could explore our passions freely. The faculty served as mentors who guided us at every step. It fills me with pride to say I am an alumnus.",
  },
  {
    name: "Krishna Soni",
    role: "Assistant Manager, ICICI Bank",
    text: "The Management programme offers cutting-edge course design and top-notch industry teachers. The University places a strong emphasis on personality development in addition to academics.",
  },
  {
    name: "Sumit Khurana",
    role: "General Manager, Ahmedabad Mirror",
    text: "The comprehensive academic program and exceptional faculty provided me with a solid grounding. I use the skills and knowledge that I acquired at JG on a daily basis.",
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our <span className="text-red-600">Alumni Say</span></h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover how JG University has shaped the careers and lives of our students.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative group hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <Quote size={40} className="text-red-100 absolute top-6 right-6 group-hover:text-red-200 transition-colors" />
              <p className="text-slate-600 italic mb-8 relative z-10 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-orange-400 flex items-center justify-center text-white font-bold text-lg shadow-inner">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}