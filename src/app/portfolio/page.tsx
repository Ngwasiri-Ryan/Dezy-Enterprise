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
    <div className="py-32 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <header className="text-center mb-32 max-w-4xl mx-auto">
          <span className="text-accent font-bold tracking-[0.5em] uppercase text-[10px] mb-6 block">Our Works</span>
          <h1 className="font-headline text-6xl md:text-8xl font-bold mb-10 text-white tracking-tighter leading-none">CRAFTED WITH <br/>EXCELLENCE</h1>
          <p className="text-xl md:text-2xl text-white/40 leading-relaxed">
            A curated showcase of branding projects, cinematic content, and artisanal crafts produced by our talented team.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-24">
          <div className="bg-card p-2 rounded-[2rem] border border-white/5 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  "px-8 py-3 rounded-[1.5rem] text-sm font-bold uppercase tracking-widest transition-all",
                  activeFilter === cat 
                    ? "bg-white text-black shadow-xl" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="masonry-grid gap-10 min-h-[800px]">
          {filteredItems.map((item, idx) => (
            <div 
              key={item.id} 
              className={cn(
                "group relative overflow-hidden rounded-[2.5rem] bg-card border border-white/5 animate-fade-in opacity-0 [animation-fill-mode:forwards]",
                item.size === 'large' ? "masonry-item-large" : "masonry-item"
              )}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <Image
                src={`https://picsum.photos/seed/${item.id + 100}/800/1200`}
                alt={item.title}
                fill
                className="object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                data-ai-hint={item.hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <span className="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-3 block">{item.category}</span>
                <h3 className="text-white font-headline text-3xl font-bold mb-8">{item.title}</h3>
                <Button size="sm" variant="outline" className="w-fit border-white/20 text-white hover:bg-white hover:text-black rounded-xl font-bold uppercase tracking-widest px-6 h-12">
                  View Story <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-32">
            <p className="text-white/20 italic text-2xl font-headline uppercase tracking-widest">No projects found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}