
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Article {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  author: string;
  slug?: string;
}

interface ArticleCardProps {
  article: Article;
  index: number;
}

const ArticleCard = ({ article, index }: ArticleCardProps) => {
  const getArticleUrl = (slug: string) => {
    return `/articles/${slug}`;
  };

  return (
    <article
      className="animate-in-view card-industrial overflow-hidden hover:border-primary/50 transition-all duration-500 group cursor-pointer h-full flex flex-col"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Clickable Image */}
      <Link to={getArticleUrl(article.slug || '')} className="relative h-48 overflow-hidden block">
        <img 
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="text-xs font-semibold text-primary bg-primary/10 backdrop-blur-sm px-3 py-1 rounded-full border border-primary/20">
            {article.category}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col">
        {/* Title */}
        <Link to={getArticleUrl(article.slug || '')}>
          <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 leading-tight line-clamp-2">
            {article.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed line-clamp-3 flex-1">
          {article.excerpt}
        </p>

        {/* Meta */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm text-muted-foreground mb-4 pt-2 border-t border-border gap-2 sm:gap-0">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="flex items-center space-x-1 sm:space-x-2">
              <Calendar size={12} className="text-primary flex-shrink-0" />
              <span className="truncate">{article.date}</span>
            </div>
            <div className="flex items-center space-x-1 sm:space-x-2">
              <Clock size={12} className="text-primary flex-shrink-0" />
              <span>{article.readTime}</span>
            </div>
          </div>
          <div className="text-primary font-medium text-xs truncate">
            {article.author}
          </div>
        </div>

        {/* Read More */}
        <Link 
          to={getArticleUrl(article.slug || '')} 
          className="flex items-center text-primary font-semibold group-hover:underline transition-all duration-300 text-sm"
        >
          <span>Read Full Article</span>
          <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1 duration-300 flex-shrink-0" />
        </Link>
      </div>
    </article>
  );
};

export default ArticleCard;
