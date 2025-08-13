
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ContactBanner from "@/components/ContactBanner";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SEO
        title="Mech n Mould | Precision Manufacturing in Lahore, Pakistan"
        description="Mech n Mould provides CNC machining, 3D scanning & printing, rapid prototyping, and automation systems in Lahore, Pakistan."
        keywords={["CNC machining Lahore", "Mech n Mould", "manufacturing Pakistan", "3D scanning Lahore", "rapid prototyping Lahore"]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Mech n Mould",
          telephone: "+92 320 7459601",
          address: {
            "@type": "PostalAddress",
            streetAddress: "23Km Multan Road, near Diamond Foam factory, Sayyad Nagar Plot #10, Mohlanwal",
            addressLocality: "Lahore",
            addressCountry: "PK",
          },
          areaServed: "Lahore, Pakistan",
          url: typeof window !== 'undefined' ? window.location.origin : ''
        }}
      />
      <main>
        <Hero />
        <Services />
      </main>
      <Footer />
      <ContactBanner />
    </div>
  );
};

export default Index;
