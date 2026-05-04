import React from "react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/Button";
import productsData from "@/data/products.json";

export default function Wishlist() {
  const { items } = useWishlist();
  
  const wishlistProducts = items.map(id => productsData.find(p => p.id === id)).filter(Boolean) as typeof productsData;

  return (
    <div className="container mx-auto px-4 py-12 min-h-[70vh]">
      <h1 className="text-4xl font-bold uppercase tracking-tighter mb-12 text-center">
        Your Wishlist
      </h1>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-20 bg-secondary sharp-edges max-w-2xl mx-auto">
          <p className="text-lg text-muted-foreground mb-6">Your wishlist is currently empty.</p>
          <Link href="/collections/all">
            <Button size="lg">Explore Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
