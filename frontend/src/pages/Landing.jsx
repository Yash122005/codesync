import LandingNavbar from '../components/landing/LandingNavbar';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';
import TechStack from '../components/landing/TechStack';
import DevExperience from '../components/landing/DevExperience';
import Footer from '../components/landing/Footer';

/**
 * SectionDivider — Prominent gradient divider with generous vertical spacing.
 * Creates clear visual separation between landing page sections.
 */
function SectionDivider() {
  return (
    <div className="py-4 sm:py-6">
      <div className="max-w-3xl mx-auto h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
    </div>
  );
}

/**
 * Landing — Full landing page composing all sections with generous spacing.
 */
export default function Landing() {
  return (
    <div className="min-h-screen bg-surface-950">
      <LandingNavbar />
      <Hero />
      <SectionDivider />
      <Features />
      <SectionDivider />
      <HowItWorks />
      <SectionDivider />
      <TechStack />
      <SectionDivider />
      <DevExperience />
      <SectionDivider />
      <Footer />
    </div>
  );
}
