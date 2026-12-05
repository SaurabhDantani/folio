import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ServicesSection from "./components/ServicesSection";
import JourneySection from "./components/JourneySection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import LeadStudioSection from "./components/LeadStudioSection";
import ScrollToTop from "./components/ScrollToTop";
import HomeExperience from "./components/HomeExperience";

export default function Home() {
  return (
    <HomeExperience>
      <Hero />
      <Projects />
      <ServicesSection />
      <JourneySection />
      <TestimonialsSection />
      <FAQSection />
      <LeadStudioSection />
      <ScrollToTop />
    </HomeExperience>
  );
}
