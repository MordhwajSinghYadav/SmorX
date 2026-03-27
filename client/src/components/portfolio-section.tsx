import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const portfolioItems = [
  {
    title: "Smart Manufacturing",
    description: "Implemented AI-driven quality control system resulting in 40% reduction in defects and 25% increase in production efficiency.",
    industry: "Manufacturing",
    color: "text-[var(--ai-accent-blue)]",
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300"
  },
  {
    title: "Healthcare Diagnostics",
    description: "Developed AI-powered diagnostic system that improved accuracy by 35% and reduced diagnosis time by 60%.",
    industry: "Healthcare",
    color: "text-[var(--ai-accent-purple)]",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300"
  },
  {
    title: "Financial Analytics",
    description: "Built predictive models for risk assessment that reduced losses by 30% and improved portfolio performance.",
    industry: "Finance",
    color: "text-[var(--ai-accent-green)]",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300"
  },
  {
    title: "Autonomous Systems",
    description: "Developed self-driving algorithms that achieved 99.9% safety rating in controlled test environments.",
    industry: "Automotive",
    color: "text-[var(--ai-accent-blue)]",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300"
  },
  {
    title: "Smart City Solutions",
    description: "Implemented IoT and AI integration for traffic optimization, reducing congestion by 45% citywide.",
    industry: "Smart Cities",
    color: "text-[var(--ai-accent-purple)]",
    image: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300"
  },
  {
    title: "E-commerce Optimization",
    description: "Created personalization engine that increased conversion rates by 55% and customer satisfaction by 40%.",
    industry: "E-commerce",
    color: "text-[var(--ai-accent-green)]",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300"
  }
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 bg-[var(--ai-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ai-light)] mb-4">Success Stories</h2>
          <p className="text-[var(--ai-gray)] text-lg max-w-2xl mx-auto">
            Real-world applications of our AI solutions across industries
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div 
              key={index}
              className="glass-effect rounded-xl overflow-hidden hover:bg-[var(--ai-secondary)]/70 transition-all duration-300 border border-[var(--ai-accent-blue)]/20 hover:border-[var(--ai-accent-blue)]/40"
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[var(--ai-light)] mb-2">{item.title}</h3>
                <p className="text-[var(--ai-gray)] text-sm mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`${item.color} text-sm font-medium`}>{item.industry}</span>
                  <button className={`${item.color} hover:text-[var(--ai-accent-blue)] transition-colors`}>
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button className="ai-button-primary px-8 py-3 rounded-lg">
            View All Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
}
