import { Car, Plane, Building, Heart, University, ShoppingCart, Zap, Shield } from "lucide-react";

const industries = [
  {
    icon: Car,
    title: "Automotive",
    description: "Autonomous systems, predictive maintenance, and quality control",
    color: "text-[var(--ai-accent-blue)]",
    hoverColor: "hover:from-[var(--ai-accent-blue)]/20 hover:to-[var(--ai-accent-purple)]/20"
  },
  {
    icon: Plane,
    title: "Aviation",
    description: "Flight optimization, safety systems, and maintenance scheduling",
    color: "text-[var(--ai-accent-purple)]",
    hoverColor: "hover:from-[var(--ai-accent-purple)]/20 hover:to-[var(--ai-accent-blue)]/20"
  },
  {
    icon: Building,
    title: "Manufacturing",
    description: "Smart factories, supply chain optimization, and quality assurance",
    color: "text-[var(--ai-accent-green)]",
    hoverColor: "hover:from-[var(--ai-accent-green)]/20 hover:to-[var(--ai-accent-blue)]/20"
  },
  {
    icon: Heart,
    title: "Healthcare",
    description: "Medical imaging, diagnosis assistance, and patient care optimization",
    color: "text-[var(--ai-accent-blue)]",
    hoverColor: "hover:from-[var(--ai-accent-blue)]/20 hover:to-[var(--ai-accent-green)]/20"
  },
  {
    icon: University,
    title: "Financial Services",
    description: "Risk assessment, fraud detection, and algorithmic trading",
    color: "text-[var(--ai-accent-purple)]",
    hoverColor: "hover:from-[var(--ai-accent-purple)]/20 hover:to-[var(--ai-accent-green)]/20"
  },
  {
    icon: ShoppingCart,
    title: "Retail & E-commerce",
    description: "Personalization, inventory management, and customer insights",
    color: "text-[var(--ai-accent-green)]",
    hoverColor: "hover:from-[var(--ai-accent-green)]/20 hover:to-[var(--ai-accent-purple)]/20"
  },
  {
    icon: Zap,
    title: "Energy & Utilities",
    description: "Smart grid management, consumption optimization, and renewable energy",
    color: "text-[var(--ai-accent-blue)]",
    hoverColor: "hover:from-[var(--ai-accent-blue)]/20 hover:to-[var(--ai-accent-purple)]/20"
  },
  {
    icon: Shield,
    title: "Security & Defense",
    description: "Threat detection, surveillance systems, and cybersecurity solutions",
    color: "text-[var(--ai-accent-purple)]",
    hoverColor: "hover:from-[var(--ai-accent-purple)]/20 hover:to-[var(--ai-accent-blue)]/20"
  }
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-20 bg-[var(--ai-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ai-light)] mb-4">Industries We Serve</h2>
          <p className="text-[var(--ai-gray)] text-lg max-w-2xl mx-auto">
            Specialized AI solutions across diverse sectors
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <div 
              key={index}
              className="group cursor-pointer"
            >
              <div className={`bg-gradient-to-br from-[var(--ai-secondary)] to-[var(--ai-primary)] rounded-xl p-6 ${industry.hoverColor} transition-all duration-300 border border-[var(--ai-secondary)] hover:border-[var(--ai-accent-blue)]/40`}>
                <div className={`${industry.color} text-5xl mb-4 group-hover:scale-110 transition-transform`}>
                  <industry.icon size={48} />
                </div>
                <h3 className="text-lg font-semibold text-[var(--ai-light)] mb-2">{industry.title}</h3>
                <p className="text-[var(--ai-gray)] text-sm">{industry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
