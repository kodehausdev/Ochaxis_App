export default function Footer() {
  return (
    <footer className="pt-20 pb-20 px-6 bg-studio-bg border-t border-studio-border">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-sans font-bold tracking-widest mb-6 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-studio-accent"></span>
              Ochaxis
            </h2>
            <p className="text-studio-ink/70 text-sm max-w-xs leading-relaxed">
              An innovation-driven interior design school providing the best conceptual and practical knowledge for the modern designer.
            </p>
          </div>
          
          {/* School Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.2em] font-extrabold mb-6 text-studio-ink">School</h4>
            <ul className="space-y-4 text-sm text-studio-ink/70">
              <li><a href="#curriculum" className="hover:text-studio-accent transition-colors">Curriculum</a></li>
              <li><a href="#" className="hover:text-studio-accent transition-colors">Internships</a></li>
              <li><a href="#" className="hover:text-studio-accent transition-colors">Enrollment</a></li>
              <li><a href="#" className="hover:text-studio-accent transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 px-0 lg:px-8">
            <h4 className="text-xs uppercase tracking-[0.2em] font-extrabold mb-6 text-studio-ink">Journal</h4>
            <p className="text-sm text-studio-ink/60 mb-6 leading-relaxed">
              Subscribe to receive design insights and cohort updates.
            </p>
            <form className="relative flex w-full max-w-sm" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-transparent border-b border-studio-ink/20 py-3 text-sm focus:outline-none focus:border-studio-accent transition-colors font-sans"
              />
              <button className="absolute right-0 bottom-3 text-[10px] uppercase tracking-widest font-bold text-studio-ink hover:text-studio-accent transition-colors">
                Join
              </button>
            </form>
          </div>
          
          {/* Contact & Address Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-extrabold mb-6 text-studio-ink">Inquiries</h4>
            <div className="space-y-6">
              <ul className="space-y-3 text-sm text-studio-ink/70 font-medium">
                <li><a href="https://www.ochaxisdesigns.com" className="hover:text-studio-accent transition-colors">ochaxisdesigns.com</a></li>
                <li>+234 815 286 8889</li>
                <li>+234 703 620 8930</li>
              </ul>
              <div className="pt-4 border-t border-studio-ink/5">
                <p className="text-xs text-studio-ink/60 leading-relaxed italic">
                  Suite B13, Melita Plaza, Gwarinpa Close,<br/>Off Gimbiya St, Area 11, Garki, Abuja.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="editorial-line mb-8 opacity-50" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-studio-ink/40 font-semibold">
            © 2026 Ochaxis Design School. Abuja, Nigeria.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest text-studio-ink/40 hover:text-studio-accent transition-colors font-semibold relative group">
              Instagram
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-studio-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-studio-ink/40 hover:text-studio-accent transition-colors font-semibold relative group">
              Pinterest
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-studio-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-studio-ink/40 hover:text-studio-accent transition-colors font-semibold relative group">
              LinkedIn
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-studio-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
