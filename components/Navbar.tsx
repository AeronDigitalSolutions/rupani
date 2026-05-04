import React, { useState } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const QUICK_LINKS = {
  Core: [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/collections/all" },
    { name: "Cart", href: "/cart" },
    { name: "Checkout", href: "/checkout" },
  ],
  User: [
    { name: "Account", href: "/account" },
    { name: "Wishlist", href: "/wishlist" },
    { name: "Orders", href: "/account?tab=orders" },
  ],
  Admin: [
    { name: "Dashboard", href: "/admin/products" },
    { name: "Products", href: "/admin/products" },
    { name: "Orders", href: "/admin/products" },
  ],
  Brand: [
    { name: "About", href: "/about" },
    { name: "Factory Story", href: "/factory-story" },
    { name: "Reviews", href: "/reviews" },
  ],
  Support: [
    { name: "Contact", href: "/contact" },
    { name: "FAQ", href: "/faq" },
    { name: "Track Order", href: "/track-order" },
  ],
  Business: [
    { name: "Offers", href: "/offers" },
    { name: "Bulk Orders", href: "/bulk-orders" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms", href: "/terms" },
    { name: "Returns", href: "/returns" },
    { name: "Shipping", href: "/shipping" },
  ],
};

export function Navbar() {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isQuickLinksOpen, setIsQuickLinksOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 -ml-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img src="/assets/images/logo/logo-rupani.webp" alt="Rupani Logo" className="h-8 md:h-10 w-auto object-contain" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/" className="hover:text-muted-foreground transition-colors">
            Home
          </Link>
          <Link href="/collections/all" className="hover:text-muted-foreground transition-colors">
            Shop
          </Link>
          <Link href="/offers" className="hover:text-muted-foreground transition-colors">
            Offers
          </Link>
          <Link href="/about" className="hover:text-muted-foreground transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-muted-foreground transition-colors">
            Contact
          </Link>

          {/* Quick Links Mega Menu */}
          <div
            className="relative group h-16 flex items-center"
            onMouseEnter={() => setIsQuickLinksOpen(true)}
            onMouseLeave={() => setIsQuickLinksOpen(false)}
          >
            <button className="flex items-center hover:text-muted-foreground transition-colors">
              Quick Links <ChevronDown className="w-4 h-4 ml-1" />
            </button>
            {isQuickLinksOpen && (
              <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[800px] bg-background border border-border p-8 grid grid-cols-3 gap-8 shadow-2xl sharp-edges">
                {Object.entries(QUICK_LINKS).map(([category, links]) => (
                  <div key={category}>
                    <h4 className="font-bold uppercase text-xs tracking-widest text-muted-foreground mb-4">
                      {category}
                    </h4>
                    <ul className="space-y-2">
                      {links.map((link) => (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            className="text-sm hover:underline underline-offset-4"
                            onClick={() => setIsQuickLinksOpen(false)}
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-1 md:space-x-4">
          <Link href="/search" className="p-2 hover:bg-secondary transition-colors sharp-edges">
            <Search className="w-5 h-5" />
          </Link>
          <Link href="/wishlist" className="p-2 hover:bg-secondary transition-colors sharp-edges relative">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-foreground text-background text-[10px] font-bold flex items-center justify-center sharp-edges">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link href="/account" className="hidden md:block p-2 hover:bg-secondary transition-colors sharp-edges">
            <User className="w-5 h-5" />
          </Link>
          <Link href="/cart" className="p-2 hover:bg-secondary transition-colors sharp-edges relative">
            <ShoppingBag className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-foreground text-background text-[10px] font-bold flex items-center justify-center sharp-edges">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full h-[calc(100vh-64px)] overflow-y-auto bg-background border-b border-border shadow-lg p-6 pb-24 z-40">
          <div className="flex flex-col space-y-6 text-lg font-bold tracking-tight">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link href="/collections/all" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            <Link href="/offers" onClick={() => setIsMobileMenuOpen(false)}>Offers</Link>
            <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <div className="pt-4 mt-4 border-t border-border">
              <Link href="/account" className="block mb-4" onClick={() => setIsMobileMenuOpen(false)}>Account</Link>
              <Link href="/wishlist" className="block mb-4" onClick={() => setIsMobileMenuOpen(false)}>Wishlist</Link>
              <Link href="/track-order" className="block mb-4" onClick={() => setIsMobileMenuOpen(false)}>Track Order</Link>
              <Link href="/admin/products" className="block text-foreground border border-foreground inline-block px-3 py-1 text-sm rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Admin Dashboard</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
