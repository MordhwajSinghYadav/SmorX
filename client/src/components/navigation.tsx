import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-md border-b border-[var(--ai-secondary)]" style={{ backgroundColor: 'rgba(2, 6, 23, 0.9)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold ai-gradient-text">
                SmorX.ai
              </h1>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-[var(--ai-light)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('industries')}
                className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Industries
              </button>
              <button 
                onClick={() => scrollToSection('demos')}
                className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Demos
              </button>
              <button 
                onClick={() => scrollToSection('portfolio')}
                className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="ai-button-primary px-4 py-2 rounded-md text-sm"
              >
                Contact
              </button>
            </div>
          </div>
          
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[var(--ai-gray)] hover:text-[var(--ai-light)]"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[var(--ai-dark)] border-t border-[var(--ai-secondary)]">
            <button 
              onClick={() => scrollToSection('home')}
              className="block text-[var(--ai-light)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-base font-medium w-full text-left"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="block text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-base font-medium w-full text-left"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('industries')}
              className="block text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-base font-medium w-full text-left"
            >
              Industries
            </button>
            <button 
              onClick={() => scrollToSection('demos')}
              className="block text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-base font-medium w-full text-left"
            >
              Demos
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="block text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] px-3 py-2 rounded-md text-base font-medium w-full text-left"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block ai-button-primary px-3 py-2 rounded-md text-base font-medium w-full text-left"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
