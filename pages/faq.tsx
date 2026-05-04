import React from "react";

export default function FAQ() {
  const faqs = [
    {
      q: "How long does shipping take?",
      a: "Standard shipping takes 3-5 business days within India. Express shipping options are available at checkout."
    },
    {
      q: "What is your return policy?",
      a: "We offer a 7-day hassle-free return or exchange policy for all unworn items in their original packaging."
    },
    {
      q: "Are the shoes true to size?",
      a: "Our shoes generally fit true to size. We recommend checking our Size Guide on the product page for precise measurements."
    },
    {
      q: "How can I track my order?",
      a: "Once your order is dispatched, you will receive an email with a tracking link. You can also use the 'Track Order' page on our website."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl min-h-[70vh]">
      <h1 className="text-4xl font-bold uppercase tracking-tighter mb-12 text-center">Frequently Asked Questions</h1>
      <div className="space-y-8">
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-border pb-6">
            <h3 className="text-lg font-bold mb-2">{faq.q}</h3>
            <p className="text-muted-foreground">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
