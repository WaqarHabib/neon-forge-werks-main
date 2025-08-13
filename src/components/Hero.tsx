
import { useEffect, useRef } from "react";
import { ArrowRight, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { Link } from "react-router-dom";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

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

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20 sm:pt-24 md:pt-16">
        <div className="max-w-4xl mx-auto">
          {/* Animated Badge */}
          <div className="animate-in-view mb-6 sm:mb-8">
            <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/30 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-primary">
              <Zap size={14} className="animate-pulse sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium">Precision Manufacturing Excellence</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="animate-in-view stagger-1 text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
            <span className="text-foreground">The Future of</span>{" "}
            <span className="text-glow text-primary">Manufacturing</span>
          </h1>

          {/* Mission Statement */}
          <p className="animate-in-view stagger-2 text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
            Welcome to the cutting edge of manufacturing excellence. Our facility in Lahore delivers{" "}
            <span className="text-primary font-semibold">precision</span>,{" "}
            <span className="text-primary font-semibold">innovation</span>, and{" "}
            <span className="text-primary font-semibold">speed</span> — serving industrial clients who demand perfection.
          </p>

          {/* CTA Buttons */}
          <div className="animate-in-view stagger-3 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <Link to="/services" className="btn-neon group w-full sm:w-auto text-center">
              Explore Our Services
              <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1 sm:w-5 sm:h-5" />
            </Link>
            <Link to="/contact?subject=Quote" className="px-4 sm:px-6 py-2.5 sm:py-3 text-foreground border border-muted-foreground hover:border-primary hover:text-primary transition-all duration-300 w-full sm:w-auto text-center">
              Request Custom Quote
            </Link>
          </div>

          {/* Stats */}
          <div className="animate-in-view stagger-4 mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 px-4">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "99.9%", label: "Precision Rate" },
              { number: "24/7", label: "Support Available" },
              { number: "10+", label: "Years Experience" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-1 sm:mb-2">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
