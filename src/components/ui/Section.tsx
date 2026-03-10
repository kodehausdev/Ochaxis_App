import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export default function Section({ children, className = "", id, dark = false }: SectionProps) {
  return (
    <section 
      id={id}
      className={`relative py-24 md:py-32 px-6 ${dark ? 'bg-studio-ink text-studio-bg' : 'bg-studio-bg text-studio-ink'} ${className}`}
    >
      {/* Subtle Texture Overlay */}
      <div className={`absolute inset-0 bg-noise pointer-events-none ${dark ? 'opacity-[0.05] mix-blend-overlay' : 'opacity-[0.03] mix-blend-multiply'}`}></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }}
        className="relative z-10 max-w-6xl mx-auto w-full"
      >
        {children}
      </motion.div>
    </section>
  );
}
