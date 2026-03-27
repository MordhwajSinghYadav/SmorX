import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Calendar, MessageCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    serviceInterest: "",
    message: ""
  });

  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/contacts", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your inquiry. We'll get back to you soon."
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        industry: "",
        serviceInterest: "",
        message: ""
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleScheduleDemo = () => {
    const subject = encodeURIComponent("Schedule a Demo - SmorX.ai");
    const body = encodeURIComponent(
      "Hi SmorX.ai team,\n\nI would like to schedule a personalized demo.\n\nPreferred date/time:\nIndustry:\nCompany:\n\nThank you."
    );
    window.location.href = `mailto:outreach@smorx.ai?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 bg-[var(--ai-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ai-light)] mb-4">Get Started Today</h2>
          <p className="text-[var(--ai-gray)] text-lg max-w-2xl mx-auto">
            Ready to transform your business with AI? Let's discuss your specific needs.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glass-effect rounded-xl p-8 border border-[var(--ai-accent-blue)]/20">
            <h3 className="text-2xl font-semibold text-[var(--ai-light)] mb-6">Contact Us</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  className="ai-input"
                  required
                />
                <Input
                  type="text"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  className="ai-input"
                  required
                />
              </div>
              <Input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="ai-input"
                required
              />
              <Input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="ai-input"
              />
              <Input
                type="text"
                placeholder="Company"
                value={formData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                className="ai-input"
              />
              <Select value={formData.industry} onValueChange={(value) => handleInputChange("industry", value)}>
                <SelectTrigger className="ai-input">
                  <SelectValue placeholder="Select Industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="automotive">Automotive</SelectItem>
                  <SelectItem value="aviation">Aviation</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="finance">Financial Services</SelectItem>
                  <SelectItem value="retail">Retail & E-commerce</SelectItem>
                  <SelectItem value="energy">Energy & Utilities</SelectItem>
                  <SelectItem value="security">Security & Defense</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <Select value={formData.serviceInterest} onValueChange={(value) => handleInputChange("serviceInterest", value)}>
                <SelectTrigger className="ai-input">
                  <SelectValue placeholder="Service Interest" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ml">Machine Learning</SelectItem>
                  <SelectItem value="nn">Neural Networks</SelectItem>
                  <SelectItem value="nlp">Natural Language Processing</SelectItem>
                  <SelectItem value="cv">Computer Vision</SelectItem>
                  <SelectItem value="analytics">Predictive Analytics</SelectItem>
                  <SelectItem value="automation">Process Automation</SelectItem>
                  <SelectItem value="consultation">AI Consultation</SelectItem>
                </SelectContent>
              </Select>
              <Textarea
                placeholder="Project Description"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className="ai-input resize-none"
                rows={4}
                required
              />
              <Button 
                type="submit" 
                disabled={contactMutation.isPending}
                className="w-full ai-button-primary py-3 rounded-lg"
              >
                {contactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="glass-effect rounded-xl p-8 border border-[var(--ai-accent-purple)]/20">
              <h3 className="text-2xl font-semibold text-[var(--ai-light)] mb-6">Quick Connect</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="text-[var(--ai-accent-purple)] text-xl mr-4" size={20} />
                  <div>
                    <div className="text-[var(--ai-light)] font-medium">Email Us</div>
                    <div className="text-[var(--ai-gray)] text-sm">outreach@smorx.ai</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="text-[var(--ai-accent-blue)] text-xl mr-4" size={20} />
                  <div>
                    <div className="text-[var(--ai-light)] font-medium">Call Us</div>
                    <div className="text-[var(--ai-gray)] text-sm">+91 8081259071</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="text-[var(--ai-accent-green)] text-xl mr-4" size={20} />
                  <div>
                    <div className="text-[var(--ai-light)] font-medium">Visit Us</div>
                    <div className="text-[var(--ai-gray)] text-sm">123 AI Innovation Drive<br />Tech City, TC 12345</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="glass-effect rounded-xl p-8 border border-[var(--ai-accent-green)]/20">
              <h3 className="text-xl font-semibold text-[var(--ai-light)] mb-4">Schedule a Demo</h3>
              <p className="text-[var(--ai-gray)] text-sm mb-4">
                Book a personalized AI demonstration tailored to your industry and needs.
              </p>
              <Button
                type="button"
                onClick={handleScheduleDemo}
                className="w-full bg-[var(--ai-accent-green)] text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
              >
                <Calendar className="mr-2" size={16} />
                Schedule Demo
              </Button>
            </div>
            
            <div className="glass-effect rounded-xl p-8 border border-[var(--ai-accent-blue)]/20">
              <h3 className="text-xl font-semibold text-[var(--ai-light)] mb-4">AI Consultation</h3>
              <p className="text-[var(--ai-gray)] text-sm mb-4">
                Get expert advice on implementing AI solutions in your organization.
              </p>
              <Button className="w-full bg-[var(--ai-accent-blue)] text-white py-3 rounded-lg hover:bg-blue-600 transition-colors">
                <MessageCircle className="mr-2" size={16} />
                Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
