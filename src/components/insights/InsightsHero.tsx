
import { Calendar, Clock, ArrowRight, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const InsightsHero = () => {
  const featuredArticle = {
    title: "The Future of Manufacturing: Industry 4.0 and Smart Factories",
    excerpt: "Exploring how digital transformation, IoT, and AI are revolutionizing the manufacturing landscape and what it means for precision manufacturing companies in Pakistan's growing industrial sector.",
    date: "December 15, 2024",
    readTime: "12 min read",
    category: "Technology",
    author: "Mechn Mould Engineering Team",
    image: "/uploads/d45c6685-6cb7-4f9f-b0b1-335d359bc31d.png"
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-industrial relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="animate-in-view mb-6">
              <span className="text-primary font-semibold tracking-wide uppercase text-sm">
                Manufacturing Intelligence
              </span>
            </div>
            <h1 className="animate-in-view stagger-1 text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Industry
              <span className="text-primary"> Insights</span>
            </h1>
            <div className="animate-in-view stagger-2 divider-neon max-w-24 mx-auto mb-6" />
            <p className="animate-in-view stagger-3 text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Stay ahead with cutting-edge insights, emerging trends, and breakthrough innovations in precision manufacturing and industrial technology.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="animate-in-view card-industrial overflow-hidden hover:border-primary/50 transition-all duration-500 group">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Content */}
              <div className="p-8 lg:p-12 space-y-6 flex flex-col justify-center">
                <div className="flex items-center space-x-4 text-sm">
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold tracking-wide">
                    Featured Article
                  </span>
                  <span className="text-muted-foreground font-medium">{featuredArticle.category}</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors duration-300">
                  {featuredArticle.title}
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-primary" />
                    <span>{featuredArticle.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock size={16} className="text-primary" />
                    <span>{featuredArticle.readTime}</span>
                  </div>
                  <div className="text-primary font-medium">
                    {featuredArticle.author}
                  </div>
                </div>
                
                <div className="pt-4">
                  <Link 
                    to="/articles/advanced-cnc-machining" 
                    className="btn-neon group/btn inline-flex items-center"
                  >
                    Read Full Article
                    <ArrowRight size={20} className="ml-3 transition-transform group-hover/btn:translate-x-1 duration-300" />
                  </Link>
                </div>
              </div>
              
              {/* Image */}
              <div className="relative h-64 lg:h-full min-h-[400px] overflow-hidden">
                <img 
                  src={featuredArticle.image}
                  alt="Industry 4.0 smart factory with IoT sensors and digital manufacturing technology"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-background/80" />
                <div className="absolute bottom-6 right-6">
                  <div className="bg-background/90 backdrop-blur-sm rounded-lg p-4 text-center border border-primary/20">
                    <TrendingUp size={40} className="text-primary mx-auto mb-2" />
                    <h3 className="text-sm font-bold text-foreground">
                      Industry 4.0
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Future Ready
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default InsightsHero;
