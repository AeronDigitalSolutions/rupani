import React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl min-h-[70vh]">
      <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4 text-center">Contact Us</h1>
      <p className="text-center text-muted-foreground mb-16">We&apos;re here to help. Send us a message and we&apos;ll respond as soon as possible.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wider mb-6">Get In Touch</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Name</label>
              <Input required />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Email</label>
              <Input type="email" required />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Message</label>
              <textarea 
                className="flex min-h-[120px] w-full border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground sharp-edges"
                required
              />
            </div>
            <Button type="submit" size="lg" className="w-full">Send Message</Button>
          </form>
        </div>
        
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">Email</h3>
            <p className="font-medium">support@rupanifootwear.com</p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">Phone</h3>
            <p className="font-medium">+91 1800-123-4567</p>
            <p className="text-xs text-muted-foreground mt-1">Mon-Fri, 9am - 6pm IST</p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">Headquarters</h3>
            <p className="font-medium">Rupani Industries Ltd.</p>
            <p className="text-muted-foreground">Industrial Area, Phase 1</p>
            <p className="text-muted-foreground">New Delhi, India</p>
          </div>
        </div>
      </div>
    </div>
  );
}
