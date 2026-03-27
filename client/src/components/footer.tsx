import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--ai-dark)] border-t border-[var(--ai-secondary)] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold ai-gradient-text mb-4">
              SmorX.ai
            </h3>
            <p className="text-[var(--ai-gray)] text-sm mb-4">
              Leading AI solutions provider transforming businesses across industries with cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-[var(--ai-accent-blue)] hover:text-[var(--ai-accent-purple)] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-[var(--ai-accent-blue)] hover:text-[var(--ai-accent-purple)] transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-[var(--ai-accent-blue)] hover:text-[var(--ai-accent-purple)] transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[var(--ai-light)] font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Machine Learning</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Neural Networks</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">NLP</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Computer Vision</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Predictive Analytics</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[var(--ai-light)] font-semibold mb-4">Industries</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Automotive</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Healthcare</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Manufacturing</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Finance</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Retail</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[var(--ai-light)] font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">About Us</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Careers</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">News</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-[var(--ai-gray)] hover:text-[var(--ai-accent-blue)] transition-colors text-sm">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[var(--ai-secondary)] mt-8 pt-8 text-center">
          <p className="text-[var(--ai-gray)] text-sm">
            © 2026 SmorX.ai. All rights reserved. Powered by artificial intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
}
