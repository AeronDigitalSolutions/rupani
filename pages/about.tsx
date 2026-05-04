import React from "react";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl min-h-[70vh]">
      <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-8 text-center">Our Story</h1>
      <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
        <p className="text-xl text-foreground font-medium mb-8 text-center">
          Rupani was born out of a desire to blend traditional Indian craftsmanship with modern, minimalist aesthetics.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          <div>
            <h3 className="text-2xl font-bold uppercase tracking-widest text-foreground mb-4">The Craft</h3>
            <p>Every pair of shoes tells a story of dedication, precision, and an uncompromising commitment to quality. We use only the finest materials, sourced responsibly to ensure durability and comfort.</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold uppercase tracking-widest text-foreground mb-4">The Vision</h3>
            <p>We believe that premium footwear should not be a luxury reserved for a few. By maintaining a factory-direct model, we eliminate unnecessary markups and deliver unparalleled value straight to your doorstep.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
