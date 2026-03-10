import Hero from './components/sections/Hero';
import Overview from './components/sections/Overview';
import ShowcaseMarquee from './components/sections/ShowcaseMarquee';
import Practice from './components/sections/Practice';
import Masters from './components/sections/Masters';
import FAQ from './components/sections/FAQ';
import Invitation from './components/sections/Invitation';
import Footer from './components/sections/Footer';
import Navigation from './components/ui/Navigation';
import ScrollToTop from './components/ui/ScrollToTop';

export default function App() {
  return (
    <main className="min-h-screen selection:bg-studio-ink selection:text-studio-bg">
      <Navigation />
      <ScrollToTop />

      <Hero />
      <Overview />
      <ShowcaseMarquee />
      <Practice />
      <Masters />
      <FAQ />
      <Invitation />
      <Footer />
    </main>
  );
}
