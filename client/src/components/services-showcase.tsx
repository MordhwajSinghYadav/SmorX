import { Bot, Brain, MessageCircle, Eye, TrendingUp, Settings } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "Machine Learning",
    description: "Advanced ML algorithms for predictive analytics, pattern recognition, and intelligent automation.",
    color: "text-[var(--ai-accent-blue)]",
    borderColor: "border-[var(--ai-accent-blue)]/20 hover:border-[var(--ai-accent-blue)]/40"
  },
  {
    icon: Brain,
    title: "Neural Networks",
    description: "Deep learning solutions for complex problem-solving and cognitive task automation.",
    color: "text-[var(--ai-accent-purple)]",
    borderColor: "border-[var(--ai-accent-purple)]/20 hover:border-[var(--ai-accent-purple)]/40"
  },
  {
    icon: MessageCircle,
    title: "Natural Language Processing",
    description: "Advanced NLP for chatbots, content analysis, and human-computer interaction.",
    color: "text-[var(--ai-accent-green)]",
    borderColor: "border-[var(--ai-accent-green)]/20 hover:border-[var(--ai-accent-green)]/40"
  },
  {
    icon: Eye,
    title: "Computer Vision",
    description: "Image recognition, object detection, and visual analysis for industrial applications.",
    color: "text-[var(--ai-accent-blue)]",
    borderColor: "border-[var(--ai-accent-blue)]/20 hover:border-[var(--ai-accent-blue)]/40"
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description: "Data-driven insights and forecasting for strategic business decision-making.",
    color: "text-[var(--ai-accent-purple)]",
    borderColor: "border-[var(--ai-accent-purple)]/20 hover:border-[var(--ai-accent-purple)]/40"
  },
  {
    icon: Settings,
    title: "Process Automation",
    description: "Intelligent automation solutions to streamline operations and reduce costs.",
    color: "text-[var(--ai-accent-green)]",
    borderColor: "border-[var(--ai-accent-green)]/20 hover:border-[var(--ai-accent-green)]/40"
  }
];

export default function ServicesShowcase() {
  return (
    <section id="services" className="py-20 bg-[var(--ai-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ai-light)] mb-4">Our AI Services</h2>
          <p className="text-[var(--ai-gray)] text-lg max-w-2xl mx-auto">
            Comprehensive artificial intelligence solutions tailored for modern enterprises
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`glass-effect rounded-xl p-6 hover:bg-[var(--ai-secondary)]/70 transition-all duration-300 border ${service.borderColor}`}
            >
              <div className={`${service.color} text-4xl mb-4`}>
                <service.icon size={48} />
              </div>
              <h3 className="text-xl font-semibold text-[var(--ai-light)] mb-3">{service.title}</h3>
              <p className="text-[var(--ai-gray)] mb-4">{service.description}</p>
              <button className={`${service.color} hover:text-[var(--ai-accent-blue)] transition-colors`}>
                Learn More <span className="ml-1">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
