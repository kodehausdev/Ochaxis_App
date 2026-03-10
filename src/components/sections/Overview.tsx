import Section from '../ui/Section';

export default function Overview() {
  return (
    <Section id="overview" dark>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-8">
            Making designing <br />
            <span className="italic text-studio-accent">worthwhile</span>.
          </h2>
          <p className="text-lg text-studio-bg/80 leading-relaxed max-w-md">
            We believe that interior design is more than just aesthetics; it's about creating spaces that profoundly impact how people live, work, and feel.
          </p>
        </div>
        
        <div className="lg:col-span-7 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-5">
              <div className="w-8 h-px bg-studio-accent mb-6"></div>
              <h3 className="text-xl font-serif tracking-wide">Comprehensive Training</h3>
              <p className="text-studio-bg/60 leading-relaxed">
                Our 4-month intensive physical training covers CAD courses, practical projects, and the business of design. We provide all necessary materials for our students.
              </p>
            </div>
            <div className="space-y-5">
              <div className="w-8 h-px bg-studio-accent mb-6"></div>
              <h3 className="text-xl font-serif tracking-wide">Hands-on Experience</h3>
              <p className="text-studio-bg/60 leading-relaxed">
                Gain real-world exposure through a one-month internship, site visits, excursions, and market surveys. We believe design is understood through practice.
              </p>
            </div>
          </div>
          
          <div className="h-px w-full bg-studio-bg/10" />
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2">
            <div>
              <p className="text-5xl font-serif mb-3 text-studio-bg">04</p>
              <p className="text-[10px] uppercase tracking-widest text-studio-accent font-bold">Months Duration</p>
            </div>
            <div>
              <p className="text-5xl font-serif mb-3 text-studio-bg">03</p>
              <p className="text-[10px] uppercase tracking-widest text-studio-accent font-bold">Days a Week</p>
            </div>
            <div>
              <p className="text-5xl font-serif mb-3 text-studio-bg">01</p>
              <p className="text-[10px] uppercase tracking-widest text-studio-accent font-bold">Month Internship</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
