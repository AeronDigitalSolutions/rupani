import React from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/Button";

interface FilterBarProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange?: (category: string) => void;
  totalProducts: number;
}

export function FilterBar({ categories, activeCategory, onCategoryChange, totalProducts }: FilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-6 border-b border-border mb-8 gap-4">
      <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors sharp-edges ${
              activeCategory === cat
                ? "bg-foreground text-background"
                : "bg-secondary text-foreground hover:bg-border"
            }`}
            onClick={() => onCategoryChange && onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      
      <div className="flex items-center justify-between w-full md:w-auto gap-4">
        <span className="text-sm text-muted-foreground whitespace-nowrap">
          {totalProducts} Products
        </span>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden md:inline">Filter</span>
          </Button>
          <Button variant="outline" className="gap-2">
            Sort by
            <ChevronDown className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
