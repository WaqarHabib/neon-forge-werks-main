import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactBanner from "@/components/ContactBanner";
import { Star, Quote, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import SEO from "@/components/SEO";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Link, useNavigate } from "react-router-dom";

const ClientsPage = () => {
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

  const testimonials = [
    {
      name: "Ahmed Hassan",
      company: "Punjab Steel Industries",
      role: "Manufacturing Director",
      rating: 5,
      quote: "Mechn Mould delivered exceptional precision on our critical aerospace components. Their attention to detail and quick turnaround times have made them our go-to manufacturing partner.",
      project: "Aerospace Component Manufacturing"
    },
    {
      name: "Sarah Khan",
      company: "TechNova Solutions",
      role: "Product Development Lead",
      rating: 5,
      quote: "The rapid prototyping services helped us accelerate our product development by 40%. The quality and precision of Mechn Mould's work is unmatched in the region.",
      project: "Rapid Prototyping & Design Validation"
    },
    {
      name: "Muhammad Ali",
      company: "Precision Auto Parts",
      role: "Operations Manager",
      rating: 5,
      quote: "Mechn Mould's CNC machining capabilities and quality control processes have significantly improved our production efficiency. Outstanding professionalism and technical expertise.",
      project: "Automotive Parts Manufacturing"
    },
    {
      name: "Dr. Fatima Sheikh",
      company: "Medical Devices Ltd.",
      role: "R&D Director",
      rating: 5,
      quote: "Working with Mechn Mould on our medical device prototypes was seamless. Their understanding of regulatory requirements and precision manufacturing is exceptional.",
      project: "Medical Device Prototyping"
    },
    {
      name: "Imran Malik",
      company: "Industrial Automation Co.",
      role: "Chief Engineer",
      rating: 5,
      quote: "The custom automation solution Mechn Mould designed has increased our production capacity by 60%. Their team's expertise in both hardware and process optimization is remarkable.",
      project: "Custom Automation Systems"
    },
    {
      name: "Lisa Chen",
      company: "Green Energy Solutions",
      role: "Project Manager",
      rating: 5,
      quote: "Mechn Mould helped us manufacture critical components for our renewable energy projects. Their commitment to sustainability and quality aligns perfectly with our values.",
      project: "Renewable Energy Components"
    }
  ];

  const clientLogos = [
    "Punjab Steel Industries",
    "TechNova Solutions", 
    "Precision Auto Parts",
    "Medical Devices Ltd.",
    "Industrial Automation Co.",
    "Green Energy Solutions",
    "Advanced Manufacturing Inc.",
    "Aerospace Components Ltd."
  ];

  const stats = [
    { number: "500+", label: "Satisfied Clients" },
    { number: "99.9%", label: "Quality Rate" },
    { number: "2000+", label: "Projects Completed" },
    { number: "10+", label: "Years Experience" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SEO
        title="Clients | Mechn Mould - Trusted Manufacturing Partner in Lahore"
        description="Discover why industry leaders in Pakistan trust Mechn Mould for precision CNC machining, rapid prototyping, and automation."
        keywords={["manufacturing clients Pakistan", "CNC partner Lahore", "Mechn Mould reviews"]}
      />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-industrial relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="animate-in-view mb-6">
              <span className="text-primary font-semibold tracking-wide uppercase text-sm">
                Our Clients
              </span>
            </div>
            <h1 className="animate-in-view stagger-1 text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Trusted by Industry
              <span className="text-primary"> Leaders</span>
            </h1>
            <div className="animate-in-view stagger-2 divider-neon max-w-24 mx-auto mb-6" />
            <p className="animate-in-view stagger-3 text-xl text-muted-foreground max-w-3xl mx-auto">
              Join hundreds of satisfied clients who trust us with their most critical manufacturing needs.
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
                <BreadcrumbPage>Clients</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="animate-in-view text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="animate-in-view text-2xl md:text-3xl font-bold text-foreground mb-4">
              Trusted by Leading Companies
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {clientLogos.map((company, index) => (
              <div
                key={index}
                className="animate-in-view card-industrial p-6 text-center hover:border-primary/50 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">
                    {company.split(' ').map(word => word[0]).join('')}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground font-medium">
                  {company}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-industrial">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="animate-in-view text-3xl md:text-4xl font-bold text-foreground mb-6">
              What Our Clients
              <span className="text-primary"> Say</span>
            </h2>
            <div className="animate-in-view divider-neon max-w-24 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="animate-in-view card-industrial p-6 hover:border-primary/50 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <div className="mb-6">
                  <Quote size={24} className="text-primary mb-3" />
                  <p className="text-muted-foreground leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                </div>

                {/* Client Info */}
                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                      <p className="text-sm text-primary font-medium">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-muted-foreground bg-muted/30 rounded px-2 py-1 inline-block">
                    {testimonial.project}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Join Our Growing
              <span className="text-primary"> Client Family</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Experience the same precision, quality, and reliability that our clients have come to trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact?subject=Start%20Your%20Project" className="btn-neon group">
                Start Your Project
                <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/insights" className="px-6 py-3 text-foreground border border-muted-foreground hover:border-primary hover:text-primary transition-all duration-300">
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ContactBanner />
    </div>
  );
};

export default ClientsPage;