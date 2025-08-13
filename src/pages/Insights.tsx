
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactBanner from "@/components/ContactBanner";
import SEO from "@/components/SEO";
import InsightsHero from "@/components/insights/InsightsHero";
import CategoryFilter from "@/components/insights/CategoryFilter";
import ArticleCard from "@/components/insights/ArticleCard";
import NewsletterSection from "@/components/insights/NewsletterSection";
import { articlesData, categories } from "@/data/articlesData";

const InsightsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [displayedArticles, setDisplayedArticles] = useState(6);
  const [isLoading, setIsLoading] = useState(false);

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
  }, [displayedArticles]);

  const filteredArticles = activeCategory === "All" 
    ? articlesData 
    : articlesData.filter(article => article.category === activeCategory);

  const articlesToShow = filteredArticles.slice(0, displayedArticles);
  const hasMoreArticles = filteredArticles.length > displayedArticles;

  const handleLoadMore = async () => {
    if (isLoading || !hasMoreArticles) return;
    
    setIsLoading(true);
    
    // Simulate loading delay for better UX
    setTimeout(() => {
      setDisplayedArticles(prev => Math.min(prev + 3, filteredArticles.length));
      setIsLoading(false);
    }, 800);
  };

  // Reset displayed articles when category changes
  useEffect(() => {
    setDisplayedArticles(6);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SEO
        title="Manufacturing Insights | Mechn Mould - Industry Blog Lahore Pakistan"
        description="Expert insights on CNC machining, precision manufacturing, automation, and industry innovations. Stay updated with Pakistan's leading manufacturing intelligence."
        keywords={["manufacturing blog Pakistan", "CNC insights Lahore", "Industry 4.0 Pakistan", "precision manufacturing", "Mechn Mould expertise"]}
      />
      
      <InsightsHero />
      
      <CategoryFilter 
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Articles Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {articlesToShow.map((article, index) => (
              <ArticleCard 
                key={`${article.slug}-${index}`}
                article={article}
                index={index}
              />
            ))}
          </div>

          {/* Load More */}
          {hasMoreArticles && (
            <div className="text-center mt-16">
              <button 
                onClick={handleLoadMore}
                disabled={isLoading}
                className={`btn-neon px-8 py-4 font-semibold transition-all duration-300 ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                aria-label={isLoading ? 'Loading more articles...' : 'Load more articles'}
              >
                {isLoading ? 'Loading...' : 'Load More Articles'}
              </button>
              <p className="text-sm text-muted-foreground mt-4">
                Showing {articlesToShow.length} of {filteredArticles.length} articles
              </p>
            </div>
          )}
        </div>
      </section>

      <NewsletterSection />

      <Footer />
      <ContactBanner />
    </div>
  );
};

export default InsightsPage;
