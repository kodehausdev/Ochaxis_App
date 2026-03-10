import Section from '../ui/Section';
import { motion } from 'motion/react';

export default function Masters() {
  return (
    <Section id="faculty" className="bg-studio-bg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.21, 0.45, 0.32, 0.9] }}
            className="relative aspect-[4/5] overflow-hidden bg-stone-200 practice-card-shadow z-10"
          >
            <img 
              src="/image/founder.png" 
              alt="Ochaxis Founder presenting certificate" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale contrast-90 brightness-90"
            />
            {/* Film Grain Overlay for editorial feel */}
            <div className="absolute inset-0 bg-noise opacity-[0.05] mix-blend-overlay pointer-events-none"></div>
          </motion.div>
          
          {/* Decorative offset border */}
          <div className="absolute -bottom-6 -left-6 w-full h-full border border-studio-accent/30 z-0 hidden md:block"></div>
        </div>
        
        <div className="lg:col-span-7 space-y-8 lg:pl-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.45, 0.32, 0.9] }}
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-studio-accent block mb-6">
              The Faculty
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-studio-ink mb-8">
              Learn directly from <br className="hidden md:block" />
              <span className="italic">practicing masters.</span>
            </h2>
            
            <div className="w-12 h-px bg-studio-accent mb-8"></div>
            
            <blockquote className="text-xl md:text-2xl font-serif italic text-studio-ink/80 leading-relaxed border-l-2 border-studio-accent/40 pl-6 my-8">
              "For some, the journey is ending, for others, it is beginning. At Ochaxis, we're oiling an ever-flourishing talent pipeline!"
            </blockquote>
            
            <p className="text-studio-muted leading-relaxed max-w-xl text-sm md:text-base">
              Mentorship is the cornerstone of the Ochaxis experience. You aren't just learning software; you are being guided by industry veterans who bring real-world architectural and interior design challenges directly into the studio.
            </p>
            
            <div className="pt-10 mt-10 border-t border-studio-border/60 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-studio-ink flex items-center justify-center text-studio-accent font-serif italic text-xl">
                O
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-studio-ink">The Founder</p>
                <p className="text-[10px] text-studio-muted mt-1 uppercase tracking-widest">Lead Instructor & Visionary</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
