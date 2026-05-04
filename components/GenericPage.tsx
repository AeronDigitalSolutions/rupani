import React from "react";

export default function GenericPage({ title }: { title: string }) {
  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl min-h-[70vh] text-center flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4">{title}</h1>
      <p className="text-muted-foreground">This section is currently being updated. Please check back later.</p>
    </div>
  );
}
