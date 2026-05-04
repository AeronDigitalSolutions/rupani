import React from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function TrackOrder() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-md min-h-[70vh] text-center">
      <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4">Track Order</h1>
      <p className="text-muted-foreground mb-8">Enter your order ID or email address to track your shipment.</p>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Input placeholder="Order ID (e.g., RUP-12345)" required />
        <Input type="email" placeholder="Email Address" required />
        <Button size="lg" className="w-full">Track</Button>
      </form>
    </div>
  );
}
