import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface PracticeCardProps {
  title: string;
  category: string;
  description: string;
  extendedDescription?: string;
  image: string;
  meta?: string;
  key?: string | number;
}

export default function PracticeCard({ title, category, description, extendedDescription, image, meta }: PracticeCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      <div 
        className="group flex flex-col bg-white border border-studio-border practice-card-shadow overflow-hidden transition-all duration-500 hover:border-studio-ink/30 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <div className="aspect-[4/3] overflow-hidden bg-stone-200">
          <img 
            src={image} 
            alt={title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="p-8 flex flex-col flex-grow bg-white transition-colors duration-500 group-hover:bg-stone-50/50">
          <span className="text-[11px] uppercase tracking-[0.3em] text-studio-accent font-extrabold mb-4">
            {category}
          </span>
          <h3 className="text-2xl font-medium mb-4 leading-tight">
            {title}
          </h3>
          <p className="text-studio-muted text-sm leading-relaxed mb-8 flex-grow">
            {description}
          </p>
          <div className="mt-auto pt-6 border-t border-studio-border flex items-center justify-between">
            {meta && (
              <span className="text-xs font-medium text-studio-ink/70">
                {meta}
              </span>
            )}
            <button className="text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 text-studio-ink transition-colors duration-300 group-hover:text-studio-accent">
              Details
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-studio-ink/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.21, 0.45, 0.32, 0.9] }}
              className="relative w-full max-w-5xl bg-studio-bg shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] border border-studio-accent/30"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-10 p-2 bg-white/50 hover:bg-white backdrop-blur-md rounded-full text-studio-ink/60 hover:text-studio-ink transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Section */}
              <div className="md:w-1/2 h-64 md:h-auto relative bg-stone-200">
                <img 
                  src={image} 
                  alt={title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Content Section */}
              <div className="md:w-1/2 p-8 md:p-12 lg:p-16 overflow-y-auto flex flex-col justify-center">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-studio-accent mb-4 block">
                  {category}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif mb-6 leading-tight text-studio-ink">
                  {title}
                </h3>
                
                <div className="w-12 h-px bg-studio-accent mb-8"></div>
                
                <p className="text-studio-muted leading-[1.8] mb-10 text-sm md:text-base">
                  {extendedDescription || description}
                </p>
                
                <div className="mt-auto pt-8 border-t border-studio-border/50">
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="group relative px-8 py-4 overflow-hidden bg-studio-ink text-studio-bg text-xs font-semibold uppercase tracking-widest transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5 inline-block"
                  >
                    <span className="relative z-10 transition-colors duration-300">Close Details</span>
                    <div className="absolute inset-0 bg-studio-accent/20 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0"></div>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
