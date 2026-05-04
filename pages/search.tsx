import React, { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { ProductCard } from "@/components/ProductCard";
import productsData from "@/data/products.json";

export default function Search() {
  const [query, setQuery] = useState("");
  
  const results = query.trim() === "" 
    ? [] 
    : productsData.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="container mx-auto px-4 py-12 min-h-[70vh]">
      <div className="max-w-2xl mx-auto mb-16 text-center">
        <h1 className="text-4xl font-bold uppercase tracking-tighter mb-8">Search</h1>
        <div className="relative">
          <Input 
            type="text" 
            placeholder="Search for products, categories..." 
            className="h-14 pl-12 text-lg"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-6 h-6" />
        </div>
      </div>

      {query.trim() !== "" && (
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8">
            {results.length} Results for &quot;{query}&quot;
          </h2>
          
          {results.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg">We couldn&apos;t find any matches for your search.</p>
              <p className="text-muted-foreground mt-2">Try checking your spelling or using more general terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
