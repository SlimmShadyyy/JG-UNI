"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 top-0 transition-all duration-700 ${scrolled ? "bg-black/90 backdrop-blur-xl border-b border-white/10 py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        <a href="/" className="flex items-center group">
          <img 
            src="https://jguni.in/images/jg-logo.svg" 
            alt="JG University" 
            className={`transition-all duration-700 object-contain ${scrolled ? "h-10" : "h-12"} group-hover:opacity-80`}
          />
        </a>

        <div className="hidden md:flex items-center space-x-12">
          <div className="flex space-x-8 text-xs font-semibold tracking-widest uppercase text-zinc-500">
            <a href="#about" className="hover:text-white transition-colors duration-300">The Vision</a>
            <a href="#programs" className="hover:text-white transition-colors duration-300">Academia</a>
            <a href="#testimonials" className="hover:text-white transition-colors duration-300">Legacy</a>
          </div>
          
          <button className="text-xs font-bold tracking-widest uppercase text-white border-b border-red-600 pb-1 hover:text-red-500 transition-colors duration-300">
            Apply
          </button>
        </div>

        <button 
          className="md:hidden text-zinc-400 hover:text-white transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center space-y-8 h-screen w-screen">
          <a href="#about" className="text-3xl font-light tracking-widest text-zinc-400 hover:text-white" onClick={() => setIsOpen(false)}>The Vision</a>
          <a href="#programs" className="text-3xl font-light tracking-widest text-zinc-400 hover:text-white" onClick={() => setIsOpen(false)}>Academia</a>
          <a href="#testimonials" className="text-3xl font-light tracking-widest text-zinc-400 hover:text-white" onClick={() => setIsOpen(false)}>Legacy</a>
          <button className="text-xl tracking-widest text-red-500 border border-red-500/30 px-8 py-3 uppercase">Apply Now</button>
        </div>
      )}
    </nav>
  );
}