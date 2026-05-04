import React from "react";
import Link from "next/link";
import { ArrowLeft, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";

export default function Cart() {
  const { items, cartTotal, removeFromCart, updateQuantity } = useCart();

  return (
    <div className="container mx-auto px-4 py-12 md:py-24 min-h-[70vh]">
      <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-12">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-secondary sharp-edges">
          <p className="text-lg text-muted-foreground mb-6">Your cart is empty.</p>
          <Link href="/collections/all">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="border-t border-border">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex py-8 border-b border-border">
                  <div className="w-24 h-32 bg-secondary shrink-0 sharp-edges overflow-hidden mr-6">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="pr-4">
                        <h3 className="font-bold text-base md:text-lg mb-1 leading-tight">{item.name}</h3>
                        {item.size && <p className="text-xs md:text-sm text-muted-foreground mt-1">Size: {item.size}</p>}
                        <p className="font-medium text-sm md:text-base mt-2">₹{item.price}</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 -mr-2 -mt-2 text-muted-foreground hover:text-foreground transition-colors shrink-0"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between md:justify-start gap-4 mt-4">
                      <div className="flex items-center border border-border sharp-edges">
                        <button 
                          className="px-4 md:px-3 py-2 md:py-1 hover:bg-secondary transition-colors"
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 md:w-10 text-center font-medium text-sm">{item.quantity}</span>
                        <button 
                          className="px-4 md:px-3 py-2 md:py-1 hover:bg-secondary transition-colors"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="font-bold text-base md:text-lg">₹{item.price * item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <Link href="/collections/all" className="inline-flex items-center text-sm font-medium hover:underline underline-offset-4">
                <ArrowLeft className="w-4 h-4 mr-2" /> Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-secondary p-8 sharp-edges sticky top-24">
              <h2 className="text-xl font-bold uppercase tracking-wider mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm mb-6 border-b border-border pb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">Calculated at checkout</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center mb-8">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-xl">₹{cartTotal}</span>
              </div>
              
              <Link href="/checkout" className="block w-full">
                <Button className="w-full text-lg h-14" size="lg">
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
