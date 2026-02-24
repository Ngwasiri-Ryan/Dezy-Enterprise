
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Filter, ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const categories = ['All', 'Design', 'Print', 'Photography', 'Video'];

const portfolioItems = [
  { id: 1, title: 'Identity Refresh', category: 'Design', hint: 'branding', size: 'normal' },
  { id: 2, title: 'Screen Print Series', category: 'Print', hint: 'screen printing', size: 'large' },
  { id: 3, title: 'Portrait Study', category: 'Photography', hint: 'portrait', size: 'normal' },
  { id: 4, title: 'Campaign Video', category: 'Video', hint: 'video production', size: 'large' },
  { id: 5, title: 'Stone Memorial', category: 'Print', hint: 'stone engraving', size: 'normal' },
  { id: 6, title: 'Product Launch', category: 'Photography', hint: 'product photo', size: 'normal' },
  { id: 7, title: 'Web Interface', category: 'Design', hint: 'ui design', size: 'large' },
  { id: 8, title: 'Music Video', category: 'Video', hint: 'music video', size: 'normal' },
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredItems = activeFilter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <header className="text-center mb-20 max-w-3xl mx-auto">
          <h1 className="font-headline text-5xl font-bold mb-6">Our Creative Work</h1>
          <p className="text-xl text-muted-foreground">
            A curated showcase of branding projects, visual content, and physical crafts produced by our talented team.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          <div className="bg-white p-1 rounded-full border shadow-sm flex flex-wrap gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-semibold transition-all",
                  activeFilter === cat 
                    ? "bg-accent text-white shadow-md" 
                    : "text-muted-foreground hover:bg-secondary"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="masonry-grid gap-6 min-h-[600px]">
          {filteredItems.map((item, idx) => (
            <div 
              key={item.id} 
              className={cn(
                "group relative overflow-hidden rounded-2xl bg-secondary animate-fade-in opacity-0 [animation-fill-mode:forwards]",
                item.size === 'large' ? "masonry-item-large" : "masonry-item"
              )}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <Image
                src={`https://picsum.photos/seed/${item.id + 100}/800/1200`}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={item.hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 block">{item.category}</span>
                <h3 className="text-white font-headline text-2xl font-bold mb-4">{item.title}</h3>
                <Button size="sm" variant="outline" className="w-fit border-white/20 text-white hover:bg-white/10 rounded-full">
                  View Case Study <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground italic">No projects found in this category yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
