import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function Checkout() {
  const router = useRouter();
  const { items, cartTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("card");

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    router.push("/order-success");
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold uppercase tracking-tighter mb-4">Checkout</h1>
        <p className="text-muted-foreground mb-8">Your cart is empty. Please add items before checking out.</p>
        <Link href="/collections/all">
          <Button>Return to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/cart" className="inline-flex items-center text-sm font-medium hover:underline underline-offset-4 mb-8">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Cart
      </Link>
      
      <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-12">
        Checkout
      </h1>

      <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Forms */}
        <div className="space-y-12">
          {/* Shipping Address */}
          <section>
            <h2 className="text-xl font-bold uppercase tracking-wider border-b border-border pb-4 mb-6">
              Shipping Information
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Email</label>
                <Input type="email" required placeholder="you@example.com" />
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">First Name</label>
                <Input required />
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Last Name</label>
                <Input required />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Address</label>
                <Input required placeholder="House/Flat No., Street, Area" />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">City</label>
                <Input required />
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">State</label>
                <Input required />
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">PIN Code</label>
                <Input required />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Phone</label>
                <Input type="tel" required />
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section>
            <h2 className="text-xl font-bold uppercase tracking-wider border-b border-border pb-4 mb-6">
              Payment Method
            </h2>
            <div className="space-y-4">
              <label 
                className={`flex items-center p-4 border sharp-edges cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-foreground bg-secondary' : 'border-border hover:bg-secondary/50'}`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value="card" 
                  checked={paymentMethod === 'card'} 
                  onChange={() => setPaymentMethod('card')}
                  className="mr-4 accent-foreground"
                />
                <span className="font-bold uppercase tracking-wider text-sm">Credit / Debit Card</span>
              </label>
              <label 
                className={`flex items-center p-4 border sharp-edges cursor-pointer transition-colors ${paymentMethod === 'upi' ? 'border-foreground bg-secondary' : 'border-border hover:bg-secondary/50'}`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value="upi" 
                  checked={paymentMethod === 'upi'} 
                  onChange={() => setPaymentMethod('upi')}
                  className="mr-4 accent-foreground"
                />
                <span className="font-bold uppercase tracking-wider text-sm">UPI (GPay, PhonePe, Paytm)</span>
              </label>
              <label 
                className={`flex items-center p-4 border sharp-edges cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-foreground bg-secondary' : 'border-border hover:bg-secondary/50'}`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value="cod" 
                  checked={paymentMethod === 'cod'} 
                  onChange={() => setPaymentMethod('cod')}
                  className="mr-4 accent-foreground"
                />
                <span className="font-bold uppercase tracking-wider text-sm">Cash on Delivery</span>
              </label>
            </div>

            {/* Mock Card Input if selected */}
            {paymentMethod === 'card' && (
              <div className="mt-6 grid grid-cols-2 gap-4 p-6 border border-border bg-secondary/30 sharp-edges">
                <div className="col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">Card Number</label>
                  <Input placeholder="0000 0000 0000 0000" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">Expiry (MM/YY)</label>
                  <Input placeholder="MM/YY" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">CVV</label>
                  <Input placeholder="123" type="password" maxLength={4} />
                </div>
              </div>
            )}
          </section>

          <Button type="submit" size="lg" className="w-full text-lg h-14 mt-8">
            Complete Order
          </Button>
        </div>

        {/* Order Summary Sidebar */}
        <div>
          <div className="bg-secondary p-8 sharp-edges sticky top-24 border border-border/50">
            <h2 className="text-xl font-bold uppercase tracking-wider mb-6 pb-4 border-b border-border">Order Details</h2>
            
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex items-center gap-4">
                  <div className="relative w-16 h-20 bg-background shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-foreground text-background text-xs font-bold flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold line-clamp-1">{item.name}</h4>
                    {item.size && <p className="text-xs text-muted-foreground">Size: {item.size}</p>}
                  </div>
                  <div className="text-sm font-medium">₹{item.price * item.quantity}</div>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-sm mb-6 border-y border-border py-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹{cartTotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">Free</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="font-bold text-lg uppercase tracking-wider">Total</span>
              <span className="font-bold text-2xl">₹{cartTotal}</span>
            </div>
            
            <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground justify-center">
              <CheckCircle2 className="w-4 h-4" /> Secure SSL Encrypted Checkout
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
