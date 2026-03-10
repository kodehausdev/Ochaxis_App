import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import Section from '../ui/Section';

const faqs = [
  {
    question: "What are the prerequisites for the program?",
    answer: "No prior design or architectural experience is required. Our curriculum is designed to take you from the absolute fundamentals up to advanced, professional-grade concepts. A passion for spaces and a willingness to learn are all you need."
  },
  {
    question: "Do I need a powerful laptop?",
    answer: "Yes. Because we teach industry-standard software like AutoCAD, SketchUp, and V-Ray, you will need a capable Windows or Mac laptop. We recommend a minimum of 16GB RAM, a dedicated graphics card, and an i5/Ryzen 5 processor (or Apple Silicon) to ensure smooth rendering."
  },
  {
    question: "What is the tuition investment?",
    answer: "The tuition for the complete 4-month intensive program is ₦250,000. This covers all your physical training, CAD courses, practical project materials, and the one-month internship placement."
  },
  {
    question: "Where are the classes held?",
    answer: "All classes are held physically at our studio located in Melita Plaza, Area 11, Garki, Abuja. We believe in-person mentorship is crucial for mastering the tactile and spatial elements of interior design."
  },
  {
    question: "What is the weekly schedule?",
    answer: "Classes are held three days a week: Mondays, Wednesdays, and Fridays. This schedule is intentionally designed to give you time on Tuesdays and Thursdays to practice your CAD skills and work on assignments."
  }
];

function FAQItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void, key?: string | number }) {
  return (
    <div className="border-b border-studio-ink/10">
      <button 
        onClick={onClick}
        className="w-full py-8 flex items-center justify-between text-left group transition-colors hover:text-studio-accent"
      >
        <h3 className={`text-xl md:text-2xl font-serif pr-8 transition-colors duration-300 ${isOpen ? 'text-studio-accent' : 'text-studio-ink'}`}>
          {question}
        </h3>
        <div className="flex-shrink-0 text-studio-ink/40 group-hover:text-studio-accent transition-colors duration-300">
          {isOpen ? <Minus strokeWidth={1.5} className="w-6 h-6" /> : <Plus strokeWidth={1.5} className="w-6 h-6" />}
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.21, 0.45, 0.32, 0.9] }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-studio-muted leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

  return (
    <Section id="faq" className="bg-stone-50">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-32">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-studio-muted block mb-4">
            Details & Logistics
          </span>
          <h2 className="text-4xl md:text-5xl font-serif leading-[1.1] text-studio-ink mb-6">
            Common <br />
            <span className="italic text-studio-accent">inquiries.</span>
          </h2>
          <p className="text-studio-muted text-sm leading-relaxed max-w-xs">
            Everything you need to know about joining the next Ochaxis cohort. If you have a question not answered here, please reach out to our admissions team.
          </p>
        </div>
        
        <div className="lg:col-span-8 border-t border-studio-ink/10">
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
