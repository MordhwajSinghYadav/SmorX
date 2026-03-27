import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToDemos = () => {
    const demosSection = document.getElementById('demos');
    if (demosSection) {
      demosSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--ai-accent-blue)]/10 to-[var(--ai-accent-purple)]/10"></div>
      
      <div className="absolute inset-0 ai-floating-elements"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="block text-[var(--ai-light)]">Next-Generation</span>
            <span className="block ai-gradient-text">
              AI Solutions
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-[var(--ai-gray)] mb-8 max-w-3xl mx-auto">
            Transforming industries through cutting-edge artificial intelligence, machine learning, and automation solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={scrollToServices}
              className="ai-button-primary px-8 py-3 rounded-lg"
            >
              Explore Services
            </button>
            <button 
              onClick={scrollToDemos}
              className="ai-button-secondary px-8 py-3 rounded-lg"
            >
              Try Demo
            </button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-subtle">
        <ChevronDown className="text-[var(--ai-accent-blue)] text-2xl" size={32} />
      </div>
    </section>
  );
}
