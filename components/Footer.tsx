import React from "react";
import Link from "next/link";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";

const FOOTER_LINKS = {
  Shop: [
    { name: "Men's Collection", href: "/collections/men" },
    { name: "Women's Collection", href: "/collections/women" },
    { name: "Daily Wear", href: "/collections/daily-wear" },
    { name: "Premium Exclusives", href: "/collections/premium" },
  ],
  Brand: [
    { name: "Our Story", href: "/about" },
    { name: "Factory Story", href: "/factory-story" },
    { name: "Customer Reviews", href: "/reviews" },
    { name: "Offers", href: "/offers" },
  ],
  Support: [
    { name: "Contact Us", href: "/contact" },
    { name: "Track Order", href: "/track-order" },
    { name: "Returns & Exchanges", href: "/returns" },
    { name: "FAQ", href: "/faq" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Shipping Info", href: "/shipping" },
    { name: "Bulk Orders", href: "/bulk-orders" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-auto">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <img src="/assets/images/logo/logo-rupani.webp" alt="Rupani Logo" className="h-10 w-auto object-contain brightness-0 invert" />
            </Link>
            <p className="text-sm text-gray-400 mb-6 max-w-sm">
              Premium, factory-direct footwear crafted for everyday elegance and enduring comfort. Made in India.
            </p>
            <form className="flex gap-2 sharp-edges" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="Enter email for updates" 
                className="bg-transparent border-gray-700 text-background placeholder:text-gray-500 sharp-edges focus-visible:ring-gray-500" 
              />
              <Button variant="outline" className="bg-transparent border-gray-700 text-white hover:bg-white hover:text-black sharp-edges">
                Subscribe
              </Button>
            </form>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold uppercase text-xs tracking-widest text-gray-400 mb-6">
                {category}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-gray-300 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Rupani. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Mock Social Icons */}
            <div className="w-8 h-8 border border-gray-800 flex items-center justify-center hover:bg-background hover:text-foreground transition-colors sharp-edges cursor-pointer">
              <span className="text-xs font-bold">IG</span>
            </div>
            <div className="w-8 h-8 border border-gray-800 flex items-center justify-center hover:bg-background hover:text-foreground transition-colors sharp-edges cursor-pointer">
              <span className="text-xs font-bold">FB</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
