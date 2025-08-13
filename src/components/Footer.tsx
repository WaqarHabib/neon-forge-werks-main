
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-industrial border-t border-border relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-5" />
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3">
              <img src="/uploads/37d1670f-7c33-4be7-b943-eff44dd9fa45.png" alt="Mech n Mould" className="h-14 w-14" />
              <span className="text-xl font-bold text-foreground">
                Mech n Mould
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Cutting-edge industrial manufacturing in Lahore, delivering precision, innovation, and excellence to clients worldwide.
            </p>
            <div className="divider-neon max-w-16" />
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Clients", path: "/clients" },
                { name: "Insights", path: "/insights" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Services</h3>
            <nav className="flex flex-col space-y-3">
              {[
                { name: "CNC Machining Jobs", id: "cnc-machining-jobs" },
                { name: "3D Scanning & Printing", id: "3d-scanning-printing" },
                { name: "Rapid Prototyping", id: "rapid-prototyping" },
                { name: "Automation Systems", id: "automation-systems" },
                { name: "Machine Tools Sales", id: "machine-tools-sales" },
              ].map((service) => (
                <Link
                  key={service.id}
                  to={`/services#${service.id}`}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {service.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">
                  23Km Multan Road, near Diamond Foam factory, Sayyad Nagar Plot #10, Mohlanwal, Lahore
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-primary flex-shrink-0" />
                <a
                  href="tel:+923207459601"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  +92 320 7459601
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-primary flex-shrink-0" />
                <a
                  href="mailto:info@neonforgewerks.com"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  info@neonforgewerks.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock size={20} className="text-primary flex-shrink-0" />
                <span className="text-muted-foreground">
                  24/7 Support Available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm">
              © {currentYear} Mech n Mould. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <span className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer">
                Privacy Policy
              </span>
              <span className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer">
                Terms of Service
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
