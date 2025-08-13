
import { useState } from "react";

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <section className="py-12 bg-card/50 backdrop-blur-sm border-y border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => onCategoryChange(category)}
              className={`px-6 py-3 rounded-full transition-all duration-300 font-medium tracking-wide ${
                category === activeCategory
                  ? "bg-primary text-primary-foreground shadow-neon"
                  : "bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary border border-border hover:border-primary/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryFilter;
