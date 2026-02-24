
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Filter, ArrowRight, ExternalLink } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const categories = ['All', 'Design', 'Print', 'Photography', 'Video', 'Web'];

const portfolioItems = [
  { id: 1, title: 'Identity Refresh', category: 'Design', hint: 'branding', aspect: 'aspect-[3/4]' },
  { id: 2, title: 'Screen Print Series', category: 'Print', hint: 'screen printing', aspect: 'aspect-[4/5]' },
  { id: 3, title: 'Burger Delight', category: 'Web', hint: 'restaurant website', aspect: 'aspect-video', link: 'https://burger-site-taupe.vercel.app' },
  { id: 4, title: 'Portrait Study', category: 'Photography', hint: 'portrait', aspect: 'aspect-square' },
  { id: 5, title: 'Campaign Video', category: 'Video', hint: 'video production', aspect: 'aspect-video' },
  { id: 6, title: 'Stone Memorial', category: 'Print', hint: 'stone engraving', aspect: 'aspect-[3/4]' },
  { id: 7, title: 'Lens View', category: 'Web', hint: 'photography portfolio', aspect: 'aspect-video', link: 'https://lens-view-4l8e.vercel.app' },
  { id: 8, title: 'Product Launch', category: 'Photography', hint: 'product photo', aspect: 'aspect-[4/5]' },
  { id: 9, title: 'Web Interface', category: 'Design', hint: 'ui design', aspect: 'aspect-video' },
  { id: 10, title: 'CyberLounge', category: 'Web', hint: 'gaming platform', aspect: 'aspect-video', link: 'https://cyberlounge-five.vercel.app' },
  { id: 11, title: 'Music Video', category: 'Video', hint: 'music video', aspect: 'aspect-[4/3]' },
  { id: 12, title: 'Luminea Cosmetics', category: 'Web', hint: 'ecommerce skincare', aspect: 'aspect-video', link: 'https://luminea.vercel.app' },
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredItems = activeFilter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <div className="py-32 bg-background relative min-h-screen">
      <div className="fixed inset-0 z-0 bg-grain pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <header className="text-center mb-32">
          <span className="text-accent font-bold tracking-[0.5em] uppercase text-[10px] mb-8 block">Our Portfolio</span>
          <h1 className="font-headline text-7xl md:text-9xl font-bold mb-12 text-white tracking-tighter leading-none">CRAFTED WITH <br/><span className="opacity-30 italic">EXCELLENCE.</span></h1>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-32">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={cn(
                "px-10 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] transition-all",
                activeFilter === cat 
                  ? "bg-white text-black shadow-2xl" 
                  : "text-white/30 hover:text-white border border-white/5"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {filteredItems.map((item, idx) => (
            <div 
              key={item.id} 
              className="masonry-item group relative overflow-hidden rounded-[2.5rem] bg-card border border-white/5 animate-fade-in opacity-0 [animation-fill-mode:forwards]"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className={cn("relative overflow-hidden w-full", item.aspect)}>
                <Image
                  src={`https://picsum.photos/seed/${item.id + 100}/800/1200`}
                  alt={item.title}
                  fill
                  className="object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  data-ai-hint={item.hint}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <span className="text-accent text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">{item.category}</span>
                <h3 className="text-white font-headline text-3xl font-bold mb-10">{item.title}</h3>
                
                {item.link ? (
                  <Button size="sm" asChild className="w-fit bg-white text-black hover:bg-[#06A77D] hover:text-white rounded-xl font-bold uppercase tracking-[0.2em] px-8 h-12 transition-all">
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                      VISIT LIVE <ExternalLink className="ml-3 w-4 h-4" />
                    </a>
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" className="w-fit border-white/20 text-white hover:bg-white hover:text-black rounded-xl font-bold uppercase tracking-[0.2em] px-8 h-12">
                    VIEW CASE <ArrowRight className="ml-3 w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-40">
            <p className="text-white/20 italic text-3xl font-headline uppercase tracking-[0.5em]">No items match this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
