import Section from '../ui/Section';
import PracticeCard from '../ui/PracticeCard';

const practices = [
  {
    title: "Interior Design Training",
    category: "Core Program",
    description: "A comprehensive 4-month intensive covering the fundamentals of interior design, spatial planning, and material selection.",
    extendedDescription: "Dive deep into the core principles of interior design. Over 16 weeks, you will explore spatial planning, color theory, lighting design, and material selection. This program is designed to take you from a novice to a confident designer capable of conceptualizing and executing complex residential and commercial projects. You will learn to balance aesthetics with functionality, creating spaces that are both beautiful and livable.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
    meta: "⏱ 4 Months Intensive"
  },
  {
    title: "CAD & Practical Projects",
    category: "Technical Skills",
    description: "Master industry-standard software and apply your skills to real-world practical projects under expert guidance.",
    extendedDescription: "Technical proficiency is the backbone of modern interior design. In this module, you will master industry-standard software including AutoCAD, SketchUp, and V-Ray. You won't just learn the tools; you will apply them to real-world scenarios. By the end of this course, you will be able to produce professional-grade 2D floor plans, 3D models, and photorealistic renders that effectively communicate your vision to clients and contractors.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800",
    meta: "💻 AutoCAD, SketchUp, V-Ray"
  },
  {
    title: "The Business of Design",
    category: "Professional Development",
    description: "Learn how to structure your design practice, manage clients, and navigate the interior design market successfully.",
    extendedDescription: "Great design skills alone aren't enough to build a successful career. This crucial module covers the business side of interior design. You will learn how to price your services, draft ironclad contracts, manage client expectations, and market your brand effectively. We also cover project management, sourcing materials, and working with contractors to ensure your designs are executed flawlessly, on time, and within budget.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    meta: "💼 Proposals & Project Mgmt"
  }
];

export default function Practice() {
  return (
    <Section id="curriculum" className="bg-stone-100">
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-studio-muted mb-4 block">
            Our Curriculum
          </span>
          <h2 className="text-4xl md:text-5xl leading-tight mb-6">
            The Practice of <span className="italic text-studio-accent">Design</span>.
          </h2>
          <p className="text-studio-muted text-base leading-relaxed">
            Our curriculum bridges the gap between theoretical aesthetics and practical execution, ensuring you graduate not just with a portfolio, but with the technical and business acumen to thrive in the industry.
          </p>
        </div>
        <button className="px-8 py-4 border border-studio-ink/20 text-studio-ink text-[11px] font-bold uppercase tracking-widest hover:border-studio-ink hover:bg-studio-ink/5 transition-all duration-300 whitespace-nowrap">
          Download Syllabus
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {practices.map((item, index) => (
          <PracticeCard 
            key={index} 
            title={item.title}
            category={item.category}
            description={item.description}
            extendedDescription={item.extendedDescription}
            image={item.image}
            meta={item.meta}
          />
        ))}
      </div>
    </Section>
  );
}
