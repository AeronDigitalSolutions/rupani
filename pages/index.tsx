import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ProductCard";
import productsData from "@/data/products.json";

const SLIDES = [
  {
    bgImage: "/assets/images/Banners/b1.png",
    mobileImage: "/assets/images/Banners/bm1.png",
    link: "/collections/premium"
  },
  {
    bgImage: "/assets/images/Banners/b2.png",
    mobileImage: "/assets/images/Banners/bm2.png",
    link: "/collections/men"
  }
];
const HOME_SECTIONS = [
  {
    id: "best-seller",
    title: "Best Seller",
    subtitle: "Our most loved and highly rated styles.",
    link: "/collections/best-seller",
    products: productsData.slice(1, 5)
  },
  {
    id: "new-arrivals",
    title: "New Arrivals",
    subtitle: "The latest additions to our collection.",
    link: "/collections/new-arrivals",
    products: productsData.slice(3, 7)
  },
  {
    id: "women",
    title: "Women Collection",
    subtitle: "Elegance meets comfort.",
    link: "/collections/women",
    products: productsData.filter(p => p.category === "Women")
  },
  {
    id: "school",
    title: "School Collection",
    subtitle: "Durable and comfortable for everyday use.",
    link: "/collections/school",
    products: [...productsData].reverse().slice(0, 4)
  },
  {
    id: "office",
    title: "Office Collection",
    subtitle: "Professional styles for the modern workplace.",
    link: "/collections/office",
    products: productsData.slice(0, 4)
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section Container */}
      <section className="relative w-full mb-32 flex flex-col items-center">
        
        {/* Slider Area */}
        <div className="relative w-full h-[75vh] md:h-auto md:aspect-[3420/1382] max-h-[90vh] bg-[#f5f5f5] flex flex-col items-center justify-center overflow-hidden">
          {/* Background Images */}
          {SLIDES.map((slide, index) => (
            <Link key={index} href={slide.link} className={`absolute inset-0 w-full h-full transition-opacity duration-1000 cursor-pointer ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}>
              <picture className="w-full h-full">
                <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
                <source media="(min-width: 768px)" srcSet={slide.bgImage} />
                <img
                  src={slide.bgImage}
                  alt={`Banner ${index + 1}`}
                  className="w-full h-full object-cover object-center"
                />
              </picture>
            </Link>
          ))}
          
          {/* Main Content Overlay (just pagination) */}
          <div className="absolute inset-0 z-20 flex flex-col justify-end items-center pb-8 md:pb-10 pointer-events-none">
            {/* Slider Pagination Lines */}
            <div className="flex gap-2 w-full max-w-md justify-center px-4 pointer-events-auto">
              {SLIDES.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-[3px] flex-1 transition-colors ${
                    i === currentSlide ? "bg-foreground" : "bg-black/20 hover:bg-black/40"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Floating Feature Bar - Positioned outside overflow-hidden */}
        <div className="absolute bottom-0 translate-y-1/2 w-[95%] md:w-11/12 max-w-6xl bg-white text-black shadow-2xl sharp-edges z-30 border border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center py-4 md:py-5 px-4 md:px-8 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="flex items-center gap-2 md:gap-3 w-full justify-center md:justify-start py-3 md:py-0 pr-0 md:pr-4">
              <span className="text-xl shrink-0">🎯</span>
              <span className="text-xs sm:text-sm font-bold tracking-tight">The Master&apos;s precision</span>
            </div>
            <div className="flex items-center gap-2 md:gap-3 w-full justify-center py-3 md:py-0 px-0 md:px-4">
              <span className="text-xl shrink-0">🦶</span>
              <span className="text-xs sm:text-sm font-bold tracking-tight text-center">Wide toe-box for Indian feet</span>
            </div>
            <div className="flex items-center gap-2 md:gap-3 w-full justify-center md:justify-end py-3 md:py-0 pl-0 md:pl-4">
              <span className="text-xl shrink-0">⚖️</span>
              <span className="text-xs sm:text-sm font-bold tracking-tight text-center md:text-right">5 stability features for any sport</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { title: "Men", image: "/assets/images/Category/men.webp", link: "/collections/men" },
              { title: "Women", image: "/assets/images/Category/women.webp", link: "/collections/women" },
              { title: "Daily Wear", image: "/assets/images/Category/daily.webp", link: "/collections/daily-wear" },
              { title: "Premium", image: "/assets/images/Category/premium.webp", link: "/collections/premium" }
            ].map((category) => (
              <Link
                href={category.link}
                key={category.title}
                className="group relative aspect-square bg-secondary overflow-hidden flex items-center justify-center sharp-edges"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <h3 className="relative z-10 text-base sm:text-lg md:text-2xl font-bold text-white uppercase tracking-wider text-center px-2">
                  {category.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Product Sections */}
      {HOME_SECTIONS.map((section, index) => (
        <React.Fragment key={section.id}>
          <section className={`py-12 md:py-20 px-4 ${index % 2 === 0 ? 'bg-background' : 'bg-secondary'} border-t border-border`}>
            <div className="container mx-auto">
              {/* Sticky Header for Mobile */}
              <div className={`sticky top-16 z-30 pt-4 pb-4 mb-8 md:static md:pt-0 md:pb-0 md:mb-12 flex flex-col md:flex-row justify-between items-start md:items-end ${index % 2 === 0 ? 'bg-background' : 'bg-secondary'}`}>
                <div>
                  <h2 className="text-3xl font-bold uppercase tracking-tighter mb-2">{section.title}</h2>
                  <p className="text-muted-foreground">{section.subtitle}</p>
                </div>
                <Link href={section.link} className="mt-4 md:mt-0 text-sm font-bold uppercase tracking-wider hover:underline underline-offset-4 flex items-center">
                  View All <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              
              {section.products.length === 0 ? (
                <div className="py-8 text-muted-foreground">Products coming soon.</div>
              ) : (
                <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
                  {section.products.map((product) => (
                    <div 
                      key={`${section.id}-${product.id}`}
                      className={`sticky top-[160px] md:static ${index % 2 === 0 ? 'bg-background' : 'bg-secondary'} pb-4 md:pb-0 border-b md:border-b-0 border-border`}
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {section.id === "new-arrivals" && (
            <section className="w-full bg-black relative border-t border-border">
              <video 
                src="/assets/videos/freepik__create-a-highquality-video-showcasing-a-brown-slid__45284.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline 
                controls={false}
                className="w-full h-auto max-h-[85vh] object-cover opacity-90"
              />
            </section>
          )}
        </React.Fragment>
      ))}

      {/* Trust Badges */}
      <section className="py-16 px-4 bg-secondary">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="flex flex-col items-center p-6">
              <ShieldCheck className="w-10 h-10 mb-4 text-foreground" />
              <h4 className="font-bold uppercase tracking-widest text-sm mb-2">Factory Direct</h4>
              <p className="text-sm text-muted-foreground">No middlemen, just premium quality at honest prices.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <Truck className="w-10 h-10 mb-4 text-foreground" />
              <h4 className="font-bold uppercase tracking-widest text-sm mb-2">Fast Shipping</h4>
              <p className="text-sm text-muted-foreground">Free delivery across India on orders over ₹999.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <RotateCcw className="w-10 h-10 mb-4 text-foreground" />
              <h4 className="font-bold uppercase tracking-widest text-sm mb-2">Easy Returns</h4>
              <p className="text-sm text-muted-foreground">7-day hassle-free return or exchange policy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-4 bg-foreground text-background">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold uppercase tracking-tighter mb-8">Crafted for the Bold</h2>
          <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
            Rupani was born out of a desire to blend traditional Indian craftsmanship with modern, minimalist aesthetics. Every pair of shoes tells a story of dedication, precision, and an uncompromising commitment to quality.
          </p>
          <Link href="/about">
            <Button variant="outline" className="bg-transparent border-gray-600 text-white hover:bg-white hover:text-black sharp-edges">
              Read Our Story
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
