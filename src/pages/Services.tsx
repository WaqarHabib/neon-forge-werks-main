import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactBanner from "@/components/ContactBanner";
import { Cog, Printer, Zap, Settings, ShoppingCart, ArrowRight, CheckCircle } from "lucide-react";
import { useEffect } from "react";
import SEO from "@/components/SEO";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Link, useNavigate } from "react-router-dom";

const ServicesPage = () => {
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

  const services = [
    {
      icon: Cog,
      title: "CNC Machining Jobs",
      description: "State-of-the-art CNC machining with unmatched precision and reliability.",
      longDescription: "Our advanced CNC machining capabilities deliver precision components with tolerances up to ±0.001\". We specialize in complex geometries using multi-axis machining centers equipped with the latest cutting-edge technology.",
      features: [
        "Multi-axis CNC machining (3, 4, and 5-axis)",
        "Precision tolerances up to ±0.001\"",
        "Material expertise: Aluminum, Steel, Titanium, Plastics",
        "Quick turnaround times",
        "Quality assurance and inspection",
        "Prototype to production volumes"
      ],
      price: "Starting from $50/hour"
    },
    {
      icon: Printer,
      title: "3D Scanning & Printing",
      description: "High-resolution 3D scanning and advanced additive manufacturing solutions.",
      longDescription: "Transform your ideas into reality with our cutting-edge 3D scanning and printing technologies. From reverse engineering to rapid prototyping, we provide comprehensive additive manufacturing solutions.",
      features: [
        "High-resolution 3D scanning services",
        "Industrial-grade 3D printing",
        "Multiple material options",
        "Reverse engineering capabilities",
        "Design optimization services",
        "Post-processing and finishing"
      ],
      price: "Starting from $5/gram"
    },
    {
      icon: Zap,
      title: "Rapid Prototyping",
      description: "Fast, accurate prototyping to accelerate your product development cycle.",
      longDescription: "Accelerate your innovation with our rapid prototyping services. From concept to functional prototype in days, not weeks. Perfect for design validation, testing, and market evaluation.",
      features: [
        "24-48 hour turnaround available",
        "Functional prototypes",
        "Design iteration support",
        "Material property testing",
        "Concept validation",
        "Pre-production sampling"
      ],
      price: "Starting from $100/part"
    },
    {
      icon: Settings,
      title: "Automation Systems",
      description: "Custom automation solutions to optimize your manufacturing processes.",
      longDescription: "Boost your productivity with our custom automation systems. We design and implement tailored solutions that optimize your manufacturing processes, reduce costs, and improve quality.",
      features: [
        "Custom automation design",
        "Process optimization",
        "ROI-focused solutions",
        "Integration with existing systems",
        "Training and support",
        "Maintenance programs"
      ],
      price: "Custom quotes available"
    },
    {
      icon: ShoppingCart,
      title: "Machine Tools Sales",
      description: "Premium machine tools and equipment with comprehensive support services.",
      longDescription: "Access premium machine tools from leading manufacturers. We provide not just equipment sales, but comprehensive support including installation, training, and ongoing maintenance services.",
      features: [
        "Premium brand partnerships",
        "Installation and setup",
        "Operator training programs",
        "Technical support",
        "Maintenance contracts",
        "Spare parts availability"
      ],
      price: "Competitive pricing"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SEO
        title="Services | Mechn Mould - CNC Machining, 3D Scanning & Automation in Lahore"
        description="Explore Mechn Mould's services: CNC machining, 3D scanning & printing, rapid prototyping, automation systems, and machine tools sales in Lahore, Pakistan."
        keywords={["CNC Lahore", "3D scanning Lahore", "rapid prototyping Pakistan", "automation systems Lahore", "Mechn Mould services"]}
      />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-industrial relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="animate-in-view mb-6">
              <span className="text-primary font-semibold tracking-wide uppercase text-sm">
                Our Services
              </span>
            </div>
            <h1 className="animate-in-view stagger-1 text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Precision Manufacturing
              <span className="text-primary"> Excellence</span>
            </h1>
            <div className="animate-in-view stagger-2 divider-neon max-w-24 mx-auto mb-6" />
            <p className="animate-in-view stagger-3 text-xl text-muted-foreground max-w-3xl mx-auto">
              Advanced manufacturing capabilities designed to meet the most demanding industrial requirements with uncompromising quality.
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumbs */}
      <section className="py-4">
        <div className="container mx-auto px-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Services</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  id={service.title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}
                  className={`animate-in-view flex flex-col lg:flex-row items-center gap-12 ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon size={32} className="text-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {service.longDescription}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <CheckCircle size={16} className="text-primary flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <button className="btn-neon group" onClick={() => navigate(`/contact?service=${encodeURIComponent(service.title)}&subject=Quote`)}>
                      Get Quote
                      <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>

                  {/* Visual */}
                  <div className="flex-1">
                    <div className="card-industrial p-8 text-center">
                      <img
                        src={{
                          "CNC Machining Jobs": "/uploads/a258cb14-8da9-43dd-a62b-dbc3e4a0716b.png",
                          "3D Scanning & Printing": "/uploads/6fb01d69-101b-4aa1-a243-5a1d2393d93c.png",
                          "Rapid Prototyping": "/uploads/5a50d2c1-2d6f-4648-91b4-00322f732c31.png",
                          "Automation Systems": "/uploads/40a2438a-2c5c-4164-af60-627094d49eb1.png",
                          "Machine Tools Sales": "/uploads/c87fe19e-ba5f-4062-abdd-eeef18946430.png",
                        }[service.title] as string}
                        alt={`${service.title} - Mechn Mould Lahore`}
                        loading="lazy"
                        className="mx-auto mb-4 rounded-lg object-cover w-full h-48"
                      />
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-industrial">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Start Your
              <span className="text-primary"> Project?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Contact us today for a custom quote tailored to your specific manufacturing needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-neon" onClick={() => navigate('/contact?subject=Custom%20Quote')}>
                Get Custom Quote
              </button>
              <button className="px-6 py-3 text-foreground border border-muted-foreground hover:border-primary hover:text-primary transition-all duration-300" onClick={() => navigate('/contact?subject=Consultation')}>
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ContactBanner />
    </div>
  );
};

export default ServicesPage;