import { useEffect } from "react";
import { Cog, Printer, Zap, Settings, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Services = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".animate-in-view");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const navigate = useNavigate();
  const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const services = [
    {
      icon: Cog,
      title: "CNC Machining Jobs",
      description: "Precision CNC machining with tolerances up to ±0.001\". Advanced multi-axis capabilities for complex geometries.",
      features: ["Multi-axis CNC", "Tight Tolerances", "Quick Turnaround"],
    },
    {
      icon: Printer,
      title: "3D Scanning & Printing",
      description: "High-resolution 3D scanning and advanced additive manufacturing for rapid prototyping and production.",
      features: ["Industrial 3D Printing", "Reverse Engineering", "Material Variety"],
    },
    {
      icon: Zap,
      title: "Rapid Prototyping",
      description: "Transform your concepts into reality with our rapid prototyping services. From design to functional prototype in days.",
      features: ["Fast Iteration", "Multiple Materials", "Design Validation"],
    },
    {
      icon: Settings,
      title: "Automation Systems",
      description: "Custom automation solutions to optimize your manufacturing processes and increase productivity.",
      features: ["Custom Solutions", "Process Optimization", "ROI Focused"],
    },
    {
      icon: ShoppingCart,
      title: "Machine Tools Sales",
      description: "Premium machine tools and equipment sales with comprehensive support and maintenance services.",
      features: ["Premium Brands", "Technical Support", "Maintenance Plans"],
    },
  ];

  return (
    <section className="py-20 bg-gradient-industrial relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-in-view mb-4">
            <span className="text-primary font-semibold tracking-wide uppercase text-sm">
              Our Services
            </span>
          </div>
          <h2 className="animate-in-view stagger-1 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Precision Manufacturing
            <span className="text-primary"> Solutions</span>
          </h2>
          <div className="animate-in-view stagger-2 divider-neon max-w-24 mx-auto mb-6" />
          <p className="animate-in-view stagger-3 text-muted-foreground text-lg max-w-2xl mx-auto">
            Advanced manufacturing capabilities designed to meet the most demanding industrial requirements
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="animate-in-view card-industrial p-6 group hover:border-primary/50 transition-all duration-500 hover:shadow-neon"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon size={32} className="text-primary" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="text-primary font-semibold hover:text-primary/80 transition-colors duration-300 group-hover:underline" onClick={() => navigate(`/services#${slugify(service.title)}`)}>
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="animate-in-view">
            <button className="btn-neon" onClick={() => navigate('/contact?subject=Custom%20Quote')}>
              Request Custom Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;