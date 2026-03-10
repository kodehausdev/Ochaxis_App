import Section from '../ui/Section';

export default function Invitation() {
  return (
    <Section id="invitation" dark>
      <div className="max-w-3xl mx-auto text-center space-y-10">
        <h2 className="text-4xl md:text-6xl leading-tight">
          Begin your <span className="italic">design</span> journey.
        </h2>
        <p className="text-lg text-studio-bg/70 leading-relaxed">
          Join our next cohort at Melita Plaza, Area 11, Garki, Abuja. Classes hold Mondays, Wednesdays, and Fridays.
        </p>
        <div className="pt-6">
          <button className="group relative px-12 py-5 overflow-hidden bg-studio-bg text-studio-ink text-sm font-semibold uppercase tracking-widest transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
            <span className="relative z-10 transition-colors duration-300">Enroll Now</span>
            <div className="absolute inset-0 bg-studio-accent/20 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0"></div>
            <div className="absolute inset-0 border border-studio-bg/20"></div>
          </button>
        </div>
      </div>
    </Section>
  );
}
