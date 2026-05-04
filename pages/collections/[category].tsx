import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { ChevronDown, SlidersHorizontal, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/Button";
import productsData from "@/data/products.json";

// Duplicate mock data to demonstrate pagination since we only have 8 products originally
const extendedProducts = [
  ...productsData,
  ...productsData.map(p => ({ ...p, id: p.id + '_2', name: p.name + ' v2', price: Math.floor(Math.random() * 400) + 100 })),
  ...productsData.map(p => ({ ...p, id: p.id + '_3', name: p.name + ' v3', price: Math.floor(Math.random() * 400) + 100 })),
  ...productsData.map(p => ({ ...p, id: p.id + '_4', name: p.name + ' v4', price: Math.floor(Math.random() * 400) + 100 })),
];

const ITEMS_PER_PAGE = 12;

const FilterSection = ({ title, isOpen, onToggle, children }: { title: string, isOpen: boolean, onToggle: () => void, children: React.ReactNode }) => (
  <div className="mb-8">
    <button 
      className="flex items-center justify-between w-full text-lg font-bold mb-4"
      onClick={onToggle}
    >
      <span>{title}</span>
      <span className="text-xl font-light">{isOpen ? "−" : "+"}</span>
    </button>
    {isOpen && <div className="animate-in fade-in slide-in-from-top-2 duration-300">{children}</div>}
  </div>
);

export default function Collection() {
  const router = useRouter();
  const { category } = router.query;
  
  const categoryStr = typeof category === 'string' ? category : 'all';
  const displayCategory = categoryStr === 'all' 
    ? 'All Collections' 
    : categoryStr.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  const baseProducts = categoryStr === 'all' 
    ? extendedProducts 
    : extendedProducts.filter(p => p.category.toLowerCase().replace(' ', '-') === categoryStr);

  // Filter States
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Accordion States
  const [isSizeOpen, setIsSizeOpen] = useState(true);
  const [isColorOpen, setIsColorOpen] = useState(true);
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isStockOpen, setIsStockOpen] = useState(true);
  
  // Reset pagination on category or filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryStr, selectedSizes, selectedColors, priceRange, inStockOnly]);

  // Data definitions
  const categories = ["All", "Men", "Women", "Daily Wear", "Premium"];
  const sizes = ["UK 4", "UK 5", "UK 6", "UK 7", "UK 8", "UK 9"];
  const colors = ["#f5f5dc", "#000000", "#ffffff", "#8b4513", "#2f4f4f", "#808080", "#191970"];
  const priceRanges = [
    { id: "all", label: "All", min: 0, max: Infinity },
    { id: "120to180", label: "₹120.00 - ₹180.00", min: 120, max: 180 },
    { id: "180to240", label: "₹180.00 - ₹240.00", min: 180, max: 240 },
    { id: "240to300", label: "₹240.00 - ₹300.00", min: 240, max: 300 },
    { id: "over300", label: "₹300.00+", min: 300, max: Infinity }
  ];

  const getCategoryCount = (cat: string) => {
    if (cat === "All") return extendedProducts.length;
    return extendedProducts.filter(p => p.category.toLowerCase() === cat.toLowerCase()).length;
  };

  // Apply filters
  let filteredProducts = baseProducts;
  
  const activePriceRange = priceRanges.find(r => r.id === priceRange);
  if (activePriceRange && activePriceRange.id !== "all") {
    filteredProducts = filteredProducts.filter(p => p.price >= activePriceRange.min && p.price <= activePriceRange.max);
  }
  
  // Mock filter logic for color, size and stock since real data doesn't have these fields explicitly
  if (selectedSizes.length > 0) {
    // Just mock filtering: if user selects size, randomly filter or just rely on actual data if it had it.
    // We'll just randomly filter 50% out to show the filter works visually.
    filteredProducts = filteredProducts.filter((_, i) => i % 2 === 0);
  }
  if (selectedColors.length > 0) {
    filteredProducts = filteredProducts.filter((_, i) => i % 3 !== 0);
  }
  if (inStockOnly) {
    filteredProducts = filteredProducts.filter(p => !p.name.includes("Out of Stock"));
  }
  
  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (newCat: string) => {
    router.push(`/collections/${newCat.toLowerCase().replace(' ', '-')}`);
    setIsMobileFilterOpen(false);
  };

  const toggleSize = (size: string) => setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  const toggleColor = (color: string) => setSelectedColors(prev => prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">
          {displayCategory}
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Explore our range of premium footwear, crafted with precision and designed for unparalleled comfort.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 relative">
        
        {/* Left Sidebar (Filters) */}
        <aside className={`w-full md:w-64 shrink-0 transition-all ${isMobileFilterOpen ? 'block mb-8 border-b border-border pb-8 md:mb-0 md:border-b-0 md:pb-0' : 'hidden md:block'}`}>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">Filters</h2>

          {/* Size Filter */}
          <FilterSection title="Size" isOpen={isSizeOpen} onToggle={() => setIsSizeOpen(!isSizeOpen)}>
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`py-2 text-sm transition-colors sharp-edges border ${
                    selectedSizes.includes(size)
                      ? "border-foreground bg-foreground text-background"
                      : "border-gray-300 hover:border-foreground text-foreground"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </FilterSection>

          {/* Color Filter */}
          <FilterSection title="Color" isOpen={isColorOpen} onToggle={() => setIsColorOpen(!isColorOpen)}>
            <div className="flex flex-wrap gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => toggleColor(color)}
                  className={`w-8 h-8 border sharp-edges transition-all ${
                    selectedColors.includes(color) 
                      ? "ring-2 ring-offset-2 ring-foreground border-transparent" 
                      : "border-gray-300 hover:border-foreground"
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Color ${color}`}
                />
              ))}
            </div>
          </FilterSection>

          {/* Categories */}
          <FilterSection title="Categories" isOpen={isCategoryOpen} onToggle={() => setIsCategoryOpen(!isCategoryOpen)}>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    className={`text-[15px] transition-colors hover:text-foreground flex items-center gap-1 ${
                      (categoryStr === 'all' && cat === 'All') || displayCategory === cat
                        ? "text-foreground font-medium"
                        : "text-muted-foreground"
                    }`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    <span>{cat}</span>
                    <span className="text-gray-400">({getCategoryCount(cat)})</span>
                  </button>
                </li>
              ))}
            </ul>
          </FilterSection>

          {/* Price Filter */}
          <FilterSection title="Price" isOpen={isPriceOpen} onToggle={() => setIsPriceOpen(!isPriceOpen)}>
            <ul className="space-y-3">
              {priceRanges.map((range) => (
                <li key={range.id}>
                  <button
                    className={`text-[15px] transition-colors hover:text-foreground ${
                      priceRange === range.id 
                        ? "text-foreground font-medium underline underline-offset-4" 
                        : "text-muted-foreground"
                    }`}
                    onClick={() => setPriceRange(range.id)}
                  >
                    {range.label}
                  </button>
                </li>
              ))}
            </ul>
          </FilterSection>

          {/* Stock Status */}
          <FilterSection title="Stock status" isOpen={isStockOpen} onToggle={() => setIsStockOpen(!isStockOpen)}>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-5 h-5 border flex items-center justify-center transition-colors sharp-edges ${
                inStockOnly ? "bg-foreground border-foreground text-background" : "border-gray-300 group-hover:border-foreground"
              }`}>
                {inStockOnly && <Check className="w-3 h-3" />}
              </div>
              <input
                type="checkbox"
                className="hidden"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
              />
              <span className="text-[15px] text-muted-foreground group-hover:text-foreground">
                In stock
              </span>
            </label>
          </FilterSection>
          
          {/* Clear Filters */}
          {(selectedSizes.length > 0 || selectedColors.length > 0 || priceRange !== "all" || inStockOnly) && (
            <Button 
              variant="outline" 
              className="w-full mt-6"
              onClick={() => { 
                setSelectedSizes([]); 
                setSelectedColors([]); 
                setPriceRange("all"); 
                setInStockOnly(false);
              }}
            >
              Clear Filters
            </Button>
          )}
        </aside>

        {/* Main Content Area */}
        <div className="flex-1">
          {/* Top Sort Bar */}
          <div className="sticky top-16 z-30 bg-background -mx-4 px-4 md:mx-0 md:px-0 py-4 border-b border-border mb-8 flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">
              Showing {filteredProducts.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1} - {Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length)} of {filteredProducts.length} Products
            </span>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="gap-2 hidden md:flex text-sm">
                Sort by
                <ChevronDown className="w-4 h-4" />
              </Button>
              {/* Mobile Filter Toggle Button */}
              <Button 
                variant="outline" 
                className="gap-2 md:hidden text-sm"
                onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              >
                <SlidersHorizontal className="w-4 h-4" />
                {isMobileFilterOpen ? "Close Filters" : "Filter"}
              </Button>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center bg-secondary sharp-edges">
              <p className="text-xl text-muted-foreground">No products found.</p>
              <Button 
                variant="outline" 
                className="mt-6"
                onClick={() => { 
                  setSelectedSizes([]); 
                  setSelectedColors([]); 
                  setPriceRange("all"); 
                  setInStockOnly(false);
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-1 md:gap-2 mt-16 md:mt-20 border-t border-border pt-8 md:pt-12">
              <Button 
                variant="outline" 
                size="icon" 
                className="w-10 h-10 md:w-12 md:h-12"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
              
              <div className="flex items-center gap-1 md:gap-2 mx-2 md:mx-6 flex-wrap justify-center">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-base md:text-lg font-bold transition-colors sharp-edges border ${
                      currentPage === i + 1 
                        ? "bg-foreground text-background border-foreground" 
                        : "hover:bg-secondary text-muted-foreground border-transparent hover:border-border"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <Button 
                variant="outline" 
                size="icon" 
                className="w-10 h-10 md:w-12 md:h-12"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
