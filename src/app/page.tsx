import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import TeamSection from "@/components/TeamSection";
import ConsultingSection from "@/components/ConsultingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Header />
      <Hero />
      <StatsBar />
      <AboutSection />
      <ProjectsSection />
      <ServicesSection />
      <CapabilitiesSection />
      <WhyChooseUsSection />
      <TeamSection />
      <ConsultingSection />
      <TestimonialsSection />
      <BlogSection />
      <Footer />
      <ChatWidget />
    </div>
  );
}
