
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactBanner from "@/components/ContactBanner";
import SEO from "@/components/SEO";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const SustainableManufacturing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SEO
        title="Sustainable Manufacturing: Environmental Excellence in Industrial Production | Mechn Mould"
        description="Explore how modern manufacturing companies implement eco-friendly practices, reduce waste, and optimize energy consumption while maintaining superior quality and operational efficiency."
        keywords={["sustainable manufacturing Pakistan", "green production Lahore", "environmental excellence", "eco-friendly manufacturing", "sustainable industry"]}
      />

      {/* Breadcrumb */}
      <section className="pt-24 pb-8">
        <div className="container mx-auto px-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/insights">Insights</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Sustainable Manufacturing</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      {/* Article Header */}
      <section className="pb-8 bg-gradient-industrial">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold text-sm">
                Environmental Leadership
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Sustainable Manufacturing: Environmental Excellence in Industrial Production
            </h1>
            
            <div className="flex items-center space-x-6 text-muted-foreground mb-8">
              <div className="flex items-center space-x-2">
                <Calendar size={16} className="text-primary" />
                <span>December 1, 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={16} className="text-primary" />
                <span>7 min read</span>
              </div>
              <div className="text-primary font-medium">
                Sustainability Team
              </div>
              <button className="flex items-center space-x-2 text-primary hover:underline">
                <Share2 size={16} />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Hero Image */}
            <div className="mb-12 rounded-lg overflow-hidden">
              <img 
                src="/uploads/e5f13bcc-e0e9-4573-9c7b-eb88ea3bb344.png"
                alt="Sustainable manufacturing facility with solar panels and green technology integration"
                className="w-full h-[500px] object-cover"
              />
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
              <p className="text-xl text-muted-foreground leading-relaxed">
                Environmental responsibility has transcended from a corporate social responsibility initiative to a fundamental business imperative. In today's manufacturing landscape, sustainable practices are not merely ethical choices—they represent strategic advantages that drive operational efficiency, regulatory compliance, and competitive differentiation.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-16 mb-8">The Business Case for Sustainable Manufacturing</h2>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                Sustainable manufacturing encompasses a comprehensive approach to production that minimizes environmental impact while maximizing economic value. This paradigm shift involves the integration of clean technologies, waste reduction strategies, energy optimization systems, and circular economy principles into every aspect of manufacturing operations.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                Research conducted by McKinsey & Company demonstrates that companies implementing comprehensive sustainability programs achieve 15-25% reductions in operational costs while improving brand reputation and customer loyalty. These findings underscore the strategic importance of environmental excellence in modern industrial competition.
              </p>

              <div className="bg-card border border-border rounded-lg p-8 my-12">
                <h3 className="text-2xl font-bold text-foreground mb-6">Sustainability Pillars</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">Energy Efficiency</h4>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>• Renewable energy integration</li>
                      <li>• Smart grid technologies</li>
                      <li>• Energy monitoring systems</li>
                      <li>• Heat recovery optimization</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">Waste Reduction</h4>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>• Zero waste to landfill initiatives</li>
                      <li>• Material recycling programs</li>
                      <li>• Lean manufacturing principles</li>
                      <li>• Closed-loop water systems</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">Resource Optimization</h4>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>• Sustainable material sourcing</li>
                      <li>• Life cycle assessment</li>
                      <li>• Supply chain transparency</li>
                      <li>• Biodegradable alternatives</li>
                    </ul>
                  </div>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-foreground mt-16 mb-8">Energy Management and Renewable Integration</h2>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Energy consumption represents one of the largest operational expenses and environmental impacts in manufacturing. Advanced energy management systems, combined with renewable energy integration, provide dual benefits of cost reduction and carbon footprint minimization.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                Our facility has implemented a comprehensive energy management strategy that includes solar panel installations, waste heat recovery systems, and intelligent power distribution networks. These initiatives have resulted in a 40% reduction in grid energy consumption and a corresponding decrease in operational costs.
              </p>

              <h3 className="text-2xl font-semibold text-foreground mt-12 mb-6">Smart Energy Technologies</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h4 className="text-lg font-bold text-foreground mb-4">Renewable Energy Systems</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Solar photovoltaic installations (500kW capacity)</li>
                    <li>• Wind energy integration where applicable</li>
                    <li>• Battery storage systems for load balancing</li>
                    <li>• Grid-tie capabilities for excess energy sale</li>
                  </ul>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h4 className="text-lg font-bold text-foreground mb-4">Energy Recovery Technologies</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Waste heat recovery from machining operations</li>
                    <li>• Compressed air system optimization</li>
                    <li>• Variable frequency drive implementations</li>
                    <li>• Smart lighting and HVAC controls</li>
                  </ul>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-foreground mt-16 mb-8">Circular Economy Implementation</h2>

              <p className="text-muted-foreground leading-relaxed mb-6">
                The transition from linear "take-make-dispose" models to circular economy principles represents a fundamental reimagining of manufacturing processes. This approach emphasizes resource efficiency, waste elimination, and the creation of closed-loop systems that minimize environmental impact while maximizing economic value.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                Our circular economy initiatives include comprehensive material recovery programs, where metal shavings and offcuts are collected, processed, and reintroduced into the production cycle. This approach has reduced raw material costs by 18% while eliminating 95% of production waste from landfill disposal.
              </p>

              <div className="bg-primary/5 border-l-4 border-primary p-8 my-12">
                <h3 className="text-xl font-bold text-foreground mb-4">Waste Stream Optimization</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">Metal Recovery</h4>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>• Automated chip collection systems</li>
                      <li>• Coolant filtration and reuse</li>
                      <li>• Scrap metal sorting and processing</li>
                      <li>• Alloy-specific recycling protocols</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">Chemical Management</h4>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>• Closed-loop coolant systems</li>
                      <li>• Biodegradable cutting fluids</li>
                      <li>• Chemical usage monitoring</li>
                      <li>• Solvent recovery and distillation</li>
                    </ul>
                  </div>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-foreground mt-16 mb-8">Water Conservation and Management</h2>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Water resources represent a critical sustainability challenge in manufacturing operations. Advanced water management systems, including closed-loop cooling circuits, rainwater harvesting, and wastewater treatment facilities, enable significant reductions in water consumption while maintaining operational efficiency.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                Our water conservation program has achieved a 60% reduction in municipal water consumption through the implementation of recycling systems, rainwater collection infrastructure, and advanced filtration technologies. These initiatives not only reduce environmental impact but also provide resilience against water scarcity and regulatory changes.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-16 mb-8">Supply Chain Sustainability</h2>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Sustainable manufacturing extends beyond facility operations to encompass the entire supply chain ecosystem. This comprehensive approach includes supplier assessment programs, transportation optimization, packaging reduction initiatives, and local sourcing strategies that minimize environmental impact while supporting regional economic development.
              </p>

              <h3 className="text-2xl font-semibold text-foreground mt-12 mb-6">Supplier Partnership Programs</h3>

              <p className="text-muted-foreground leading-relaxed mb-8">
                We have established sustainability criteria for all suppliers, requiring environmental management system certifications, carbon footprint reporting, and continuous improvement commitments. This collaborative approach has resulted in supply chain emission reductions of 25% over the past three years while strengthening supplier relationships and ensuring long-term material security.
              </p>

              <div className="bg-card border border-border rounded-lg p-8 my-12">
                <h3 className="text-xl font-bold text-foreground mb-4">Sustainability Metrics and Performance</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">40%</div>
                    <div className="text-sm text-muted-foreground">Energy Consumption Reduction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">95%</div>
                    <div className="text-sm text-muted-foreground">Waste Diversion from Landfills</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">60%</div>
                    <div className="text-sm text-muted-foreground">Water Consumption Reduction</div>
                  </div>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-foreground mt-16 mb-8">Regulatory Compliance and Certification</h2>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Environmental regulations continue to evolve and intensify across global markets. Proactive compliance strategies, including ISO 14001 environmental management system implementation, carbon footprint reporting, and environmental impact assessments, ensure regulatory adherence while positioning organizations for future regulatory changes.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                Our facility maintains certifications including ISO 14001:2015 for environmental management, ISO 50001 for energy management, and participates in voluntary carbon disclosure programs. These certifications provide third-party validation of our sustainability commitments while enabling access to environmentally conscious markets and customers.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-16 mb-8">Future Outlook: Technology and Innovation</h2>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Emerging technologies such as artificial intelligence, machine learning, and advanced materials science are creating new opportunities for sustainable manufacturing innovation. AI-driven energy optimization, predictive maintenance systems, and bio-based materials represent the next frontier in environmental excellence.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                The convergence of digital technologies with sustainability objectives is enabling unprecedented levels of environmental performance optimization. Organizations that embrace this technological transformation will achieve competitive advantages through reduced operational costs, enhanced regulatory compliance, and improved market positioning.
              </p>
            </div>

            {/* CTA Section */}
            <div className="mt-16 p-8 bg-gradient-industrial rounded-lg text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Partner with Environmental Leaders
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Discover how our sustainable manufacturing practices can enhance your environmental performance while reducing operational costs.
              </p>
              <Link to="/contact?subject=Sustainable%20Manufacturing%20Consultation" className="btn-neon inline-flex items-center">
                Explore Sustainability Solutions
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

export default SustainableManufacturing;
