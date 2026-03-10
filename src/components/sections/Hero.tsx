import { motion } from 'motion/react';
import BeforeAfterSlider from '../ui/BeforeAfterSlider';
import { Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center px-6 pt-28 md:pt-32 pb-16 overflow-hidden bg-studio-bg">
      {/* Subtle Texture & Gradient Overlays */}
      <div className="absolute inset-0 bg-noise opacity-[0.05] pointer-events-none mix-blend-multiply"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-studio-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-studio-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.21, 0.45, 0.32, 0.9] }}
          >
            {/* Immediate Trust Signals */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex -space-x-3">
                <img src="https://i.pravatar.cc/100?img=44" alt="Student" width="40" height="40" loading="lazy" className="w-10 h-10 rounded-full border-2 border-studio-bg" />
                <img src="https://i.pravatar.cc/100?img=32" alt="Student" width="40" height="40" loading="lazy" className="w-10 h-10 rounded-full border-2 border-studio-bg" />
                <img src="https://i.pravatar.cc/100?img=12" alt="Student" width="40" height="40" loading="lazy" className="w-10 h-10 rounded-full border-2 border-studio-bg" />
                <div className="w-10 h-10 rounded-full border-2 border-studio-bg bg-studio-ink text-white flex items-center justify-center text-xs font-bold">
                  +1k
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-studio-accent">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-studio-ink font-bold text-xs ml-1">4.9/5</span>
                </div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-studio-ink font-extrabold mt-1">
                  Abuja's #1 Rated Design School
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-serif leading-[1.05] tracking-tight mb-6">
              Master the Art of <span className="italic">Interior Design</span>.
            </h1>
            <p className="text-base md:text-lg text-studio-muted max-w-md leading-[1.7] mb-8">
              Turn your creative passion into a professional career. Our 4-month intensive program provides the conceptual and practical knowledge to transform spaces with confidence.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <button 
                onClick={() => document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative px-8 py-4 overflow-hidden bg-studio-accent text-white text-sm font-bold uppercase tracking-widest transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5 inline-block"
              >
                <span className="relative z-10 transition-colors duration-300">Enroll Now</span>
                <div className="absolute inset-0 bg-studio-ink translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0"></div>
              </button>
              <button 
                onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border border-studio-ink/30 text-studio-ink text-sm font-bold uppercase tracking-widest hover:border-studio-ink hover:bg-studio-ink/5 transition-all"
              >
                Our Curriculum
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className="lg:col-span-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.21, 0.45, 0.32, 0.9] }}
            className="aspect-square md:aspect-[4/3] bg-stone-200 overflow-hidden border border-studio-border practice-card-shadow relative group"
          >
            <BeforeAfterSlider 
              beforeImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=60&w=1200"
              afterImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=60&w=1200"
              beforeLabel=""
              afterLabel=""
              beforeClassName="!w-[200%] !max-w-none !right-auto"
              afterClassName="!w-[200%] !max-w-none !left-[-100%] !right-auto"
            />
          </motion.div>
          <div className="absolute -top-6 -right-6 md:top-8 md:-right-8 bg-studio-ink text-studio-bg p-6 border border-studio-accent/30 shadow-2xl z-20 rounded-sm transform rotate-3 hover:rotate-0 hover:-translate-y-2 transition-all duration-500 cursor-default group/badge">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-2 h-2 rounded-full bg-studio-accent animate-pulse"></div>
              <p className="text-[11px] uppercase tracking-widest font-bold text-studio-accent">Next Cohort</p>
            </div>
            <p className="text-lg font-serif italic text-white ml-4 group-hover/badge:text-studio-accent transition-colors duration-500">Enrolling Now</p>
          </div>
        </div>
      </div>
      
      {/* Background subtle element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-100/50 -z-10" />
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-3 hidden md:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-studio-muted font-bold">Scroll</span>
        <div className="w-px h-12 bg-studio-ink/10 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-studio-accent"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
