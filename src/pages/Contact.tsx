import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactBanner from "@/components/ContactBanner";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import SEO from "@/components/SEO";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
    service: ""
  });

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
    // Reset form or show success message
  };

  const services = [
    "CNC Machining Jobs",
    "3D Scanning & Printing", 
    "Rapid Prototyping",
    "Automation Systems",
    "Machine Tools Sales",
    "General Inquiry"
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: "23Km Multan Road, near Diamond Foam factory, Sayyad Nagar Plot #10, Mohlanwal, Lahore",
      link: "https://maps.google.com",
      linkText: "Get Directions"
    },
    {
      icon: Phone,
      title: "Phone",
      details: "+92 320 7459601",
      link: "tel:+923207459601",
      linkText: "Call Now"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      details: "+92 320 7459601",
      link: "https://wa.me/923207459601",
      linkText: "Chat on WhatsApp"
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@neonforgewerks.com",
      link: "mailto:info@neonforgewerks.com",
      linkText: "Send Email"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "24/7 Support Available",
      link: "",
      linkText: "Always Available"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SEO
        title="Contact | Mech n Mould - Lahore Pakistan"
        description="Contact Mech n Mould for CNC machining, 3D scanning & printing, rapid prototyping, and automation systems in Lahore, Pakistan."
        keywords={["contact Mech n Mould", "CNC Lahore contact", "manufacturing Pakistan"]}
      />
      
      {/* Hero Section with New Image */}
      <section 
        className="pt-24 pb-16 relative overflow-hidden min-h-[60vh] flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/uploads/2e87005f-60c2-4dc1-b8c0-486e563e430a.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="animate-in-view mb-6">
              <span className="text-primary font-semibold tracking-wide uppercase text-sm">
                Get In Touch
              </span>
            </div>
            <h1 className="animate-in-view stagger-1 text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Contact Our
              <span className="text-primary"> Expert Team</span>
            </h1>
            <div className="animate-in-view stagger-2 divider-neon max-w-24 mx-auto mb-6" />
            <p className="animate-in-view stagger-3 text-xl text-gray-200 max-w-3xl mx-auto">
              Ready to discuss your manufacturing needs? Our experts are here to help you find the perfect solution.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  className="animate-in-view card-industrial p-6 text-center hover:border-primary/50 transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon size={32} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {info.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    {info.details}
                  </p>
                  {info.link && (
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 font-medium transition-colors duration-300"
                    >
                      {info.linkText}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gradient-industrial">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-in-view">
              <div className="card-industrial p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-primary focus:outline-none transition-colors duration-300"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-primary focus:outline-none transition-colors duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-primary focus:outline-none transition-colors duration-300"
                        placeholder="Your company name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-primary focus:outline-none transition-colors duration-300"
                        placeholder="+92 300 1234567"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-primary focus:outline-none transition-colors duration-300"
                    >
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-primary focus:outline-none transition-colors duration-300"
                      placeholder="Brief subject of your inquiry"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-primary focus:outline-none transition-colors duration-300 resize-none"
                      placeholder="Tell us about your project requirements, timeline, and any specific needs..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-neon w-full group"
                  >
                    Send Message
                    <Send size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              </div>
            </div>

            {/* Map/Location Info */}
            <div className="animate-in-view stagger-1">
              <div className="card-industrial p-8 h-full">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Visit Our Facility
                </h2>
                
                {/* Map Placeholder */}
                <div className="bg-muted/20 rounded-lg h-64 flex items-center justify-center mb-6">
                  <div className="text-center">
                    <MapPin size={48} className="text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Interactive map will be loaded here
                    </p>
                  </div>
                </div>

                {/* Location Details */}
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Manufacturing Facility
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      23Km Multan Road, near Diamond Foam factory<br />
                      Sayyad Nagar Plot #10<br />
                      Mohlanwal, Lahore, Pakistan
                    </p>
                  </div>

                  <div className="divider-neon" />

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Why Visit Us?
                    </h3>
                    <ul className="text-muted-foreground text-sm space-y-2">
                      <li>• Tour our state-of-the-art facility</li>
                      <li>• Meet our expert engineering team</li>
                      <li>• See our equipment and capabilities</li>
                      <li>• Discuss your project requirements</li>
                      <li>• Get hands-on demonstrations</li>
                    </ul>
                  </div>

                  <div className="pt-4">
                    <button className="btn-neon w-full" onClick={() => window.open('https://maps.google.com/?q=23Km%20Multan%20Road%20near%20Diamond%20Foam%20factory%20Sayyad%20Nagar%20Plot%20%2310%20Mohlanwal%20Lahore','_blank') }>
                      Schedule a Visit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Need Immediate
              <span className="text-primary"> Assistance?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              For urgent inquiries or immediate support, reach out to us directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/923207459601"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 font-medium"
              >
                <MessageCircle size={20} />
                <span>WhatsApp Chat</span>
              </a>
              <a
                href="tel:+923207459601"
                className="btn-neon"
              >
                Call +92 320 7459601
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ContactBanner />
    </div>
  );
};

export default ContactPage;
