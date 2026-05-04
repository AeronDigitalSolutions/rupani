import React, { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { ArrowLeft, Heart, ShoppingBag, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Button } from "@/components/ui/Button";
import productsData from "@/data/products.json";

export default function Product() {
  const router = useRouter();
  const { slug } = router.query;
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [error, setError] = useState(false);

  // Find product
  const product = productsData.find((p) => p.slug === slug);

  if (!product && typeof slug === 'string') {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold uppercase tracking-tighter mb-4">Product Not Found</h1>
        <p className="mb-8">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Link href="/collections/all"><Button>Back to Shop</Button></Link>
      </div>
    );
  }

  if (!product) return null; // loading state

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError(true);
      return;
    }
    setError(false);
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      size: selectedSize,
    });
    // Optional: add some toast notification here
  };

  const toggleWishlist = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const sizes = ["6", "7", "8", "9", "10", "11"];

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href={`/collections/${product.category.toLowerCase().replace(' ', '-')}`} className="inline-flex items-center text-sm font-medium hover:underline underline-offset-4 mb-8">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to {product.category}
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-24">
        {/* Images */}
        <div className="bg-secondary sharp-edges aspect-[4/5] relative overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          {product.originalPrice && product.originalPrice > product.price && (
            <div className="absolute top-4 left-4 bg-foreground text-background font-bold px-3 py-1 sharp-edges">
              SALE
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-6 border-b border-border pb-6">
            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">
              {product.category}
            </p>
            <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-4">
              {product.name}
            </h1>
            <div className="flex items-end gap-4">
              <span className="text-3xl font-bold">₹{product.price}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xl text-muted-foreground line-through mb-1">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold uppercase tracking-widest text-sm">Select Size</span>
              <button className="text-xs text-muted-foreground underline underline-offset-4">Size Guide</button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => { setSelectedSize(size); setError(false); }}
                  className={`py-3 text-sm font-bold transition-colors sharp-edges border ${
                    selectedSize === size 
                      ? "border-foreground bg-foreground text-background" 
                      : "border-border hover:border-foreground"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {error && <p className="text-red-500 text-xs mt-2 font-medium">Please select a size.</p>}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="flex-1 h-14 text-lg" onClick={handleAddToCart}>
              <ShoppingBag className="w-5 h-5 mr-2" /> Add to Cart
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8" onClick={toggleWishlist}>
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? "fill-foreground" : ""}`} />
            </Button>
          </div>

          {/* Description */}
          <div className="prose prose-sm max-w-none mb-12">
            <p>
              Experience the perfect blend of style and comfort with our {product.name}. 
              Crafted from premium materials, these shoes are designed to provide all-day support 
              without compromising on elegance. The minimalist design ensures they pair seamlessly 
              with any wardrobe, making them an essential addition to your collection.
            </p>
            <ul>
              <li>Premium handcrafted quality</li>
              <li>Ergonomic design for all-day comfort</li>
              <li>Durable, slip-resistant outsole</li>
              <li>Breathable inner lining</li>
            </ul>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 sm:gap-y-4 gap-x-4 border-t border-border pt-8">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-1">Free Shipping</h4>
                <p className="text-xs text-muted-foreground">On all orders over ₹999</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="w-5 h-5 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-1">Easy Returns</h4>
                <p className="text-xs text-muted-foreground">7 days return policy</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-1">Quality Guarantee</h4>
                <p className="text-xs text-muted-foreground">6 months warranty</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
