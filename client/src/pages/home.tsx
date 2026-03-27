import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesShowcase from "@/components/services-showcase";
import IndustriesSection from "@/components/industries-section";
import InteractiveDemos from "@/components/interactive-demos";
import PortfolioSection from "@/components/portfolio-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import ChatWidget from "@/components/chat-widget";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });

    // Header background on scroll
    const handleScroll = () => {
      const header = document.querySelector('nav');
      if (header) {
        if (window.scrollY > 50) {
          header.style.backgroundColor = 'rgba(2, 6, 23, 0.95)';
        } else {
          header.style.backgroundColor = 'rgba(2, 6, 23, 0.9)';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--ai-dark)] text-[var(--ai-light)]">
      <Navigation />
      <HeroSection />
      <ServicesShowcase />
      <IndustriesSection />
      <InteractiveDemos />
      <PortfolioSection />
      <ContactSection />
      <Footer />
      <ChatWidget />
    </div>
  );
}
