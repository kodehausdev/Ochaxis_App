import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-in-out px-6 md:px-12 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-lg border-b border-black/5 py-4 shadow-sm' 
          : 'bg-transparent py-10'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex flex-col">
          <a 
            href="/" 
            className={`font-sans font-bold tracking-widest leading-none transition-all duration-500 ease-in-out flex items-center gap-3 ${
              scrolled ? 'text-xl md:text-2xl' : 'text-3xl md:text-4xl'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-studio-accent"></span>
            Ochaxis
          </a>
          <AnimatePresence mode="wait">
            {!scrolled && (
              <motion.span 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.4 }}
                className="text-[9px] uppercase tracking-[0.4em] font-bold text-studio-muted mt-2 hidden md:block"
              >
                Interior Design School — Abuja
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-12">
          <div className="hidden lg:flex gap-16 text-[13px] uppercase tracking-[0.3em] font-bold">
            <a href="#overview" className="hover:text-studio-muted transition-colors relative group">
              Overview
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-studio-ink transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#curriculum" className="hover:text-studio-muted transition-colors relative group">
              Curriculum
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-studio-ink transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#invitation" className="hover:text-studio-muted transition-colors relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-studio-ink transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
          
          <button 
            onClick={() => document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' })}
            className={`group relative px-6 py-3 overflow-hidden text-[10px] uppercase tracking-widest font-bold transition-all duration-500 ${
            scrolled
              ? 'bg-studio-ink text-studio-bg shadow-md hover:shadow-lg hover:-translate-y-0.5'
              : 'bg-transparent text-studio-ink border border-studio-ink hover:bg-studio-ink hover:text-studio-bg'
          }`}>
            <span className="relative z-10 transition-colors duration-300">Enroll Now</span>
            <div className={`absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 ${
              scrolled ? 'bg-studio-accent/20' : 'bg-studio-ink'
            }`}></div>
          </button>
        </div>
      </div>
    </nav>
  );
}
