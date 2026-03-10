import { motion } from 'motion/react';

const showcaseImages = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600607687644-aac4c15cecb1?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
];

export default function ShowcaseMarquee() {
  return (
    <section className="py-24 md:py-32 bg-studio-ink overflow-hidden relative border-t border-studio-bg/10">
      {/* Subtle Texture Overlay */}
      <div className="absolute inset-0 bg-noise opacity-[0.05] mix-blend-overlay pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-studio-accent block mb-4">
            Student Showcase
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-studio-bg leading-[1.1]">
            The standard of <br className="hidden md:block" />
            <span className="italic text-studio-accent">excellence.</span>
          </h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[10px] uppercase tracking-[0.2em] text-studio-bg/50 font-bold border-b border-studio-bg/20 pb-1"
        >
          Selected Works — Cohort '25
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden flex z-10">
        <div className="flex w-max animate-marquee hover:cursor-grab active:cursor-grabbing">
          {/* First Set */}
          <div className="flex gap-4 md:gap-8 px-2 md:px-4">
            {showcaseImages.map((src, idx) => (
              <div 
                key={`set1-${idx}`} 
                className="relative w-[280px] sm:w-[350px] md:w-[450px] aspect-[4/3] overflow-hidden group bg-stone-200"
              >
                <img 
                  src={src} 
                  alt={`Student Work ${idx + 1}`} 
                  width="450"
                  height="338"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-studio-ink/30 transition-colors duration-500 group-hover:bg-transparent"></div>
              </div>
            ))}
          </div>
          
          {/* Second Set (Duplicate for seamless loop) */}
          <div className="flex gap-4 md:gap-8 px-2 md:px-4">
            {showcaseImages.map((src, idx) => (
              <div 
                key={`set2-${idx}`} 
                className="relative w-[280px] sm:w-[350px] md:w-[450px] aspect-[4/3] overflow-hidden group bg-stone-200"
              >
                <img 
                  src={src} 
                  alt={`Student Work ${idx + 1}`} 
                  width="450"
                  height="338"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-studio-ink/30 transition-colors duration-500 group-hover:bg-transparent"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
