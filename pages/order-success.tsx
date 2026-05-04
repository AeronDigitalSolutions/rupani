import React from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function OrderSuccess() {
  return (
    <div className="container mx-auto px-4 py-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
      <CheckCircle className="w-20 h-20 text-foreground mb-8" />
      <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">
        Order Confirmed
      </h1>
      <p className="text-lg text-muted-foreground max-w-xl mb-2">
        Thank you for your purchase! Your order #RUP-{Math.floor(10000 + Math.random() * 90000)} has been placed successfully.
      </p>
      <p className="text-md text-muted-foreground max-w-xl mb-12">
        We&apos;ve sent a confirmation email with your order details and tracking information.
      </p>
      <div className="flex gap-4">
        <Link href="/collections/all">
          <Button size="lg" className="px-8 h-12 text-md">Continue Shopping</Button>
        </Link>
        <Link href="/account?tab=orders">
          <Button variant="outline" size="lg" className="px-8 h-12 text-md">View Order</Button>
        </Link>
      </div>
    </div>
  );
}
