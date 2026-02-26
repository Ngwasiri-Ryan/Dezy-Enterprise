
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { portfolioItems } from '@/lib/portfolio-data';

const categories = ['All', 'Web', 'Photography', 'Hoodies', 'T-Shirts', 'Mugs', 'Resin Art', 'Accessories'];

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
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className={cn("relative overflow-hidden w-full", item.aspect)}>
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <span className="text-accent text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">{item.category}</span>
                <h3 className="text-white font-headline text-3xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8">{item.desc}</p>

                {item.link ? (
                  <Button size="sm" asChild className="w-fit bg-white text-black hover:bg-[#06A77D] hover:text-white rounded-xl font-bold uppercase tracking-[0.2em] px-8 h-12 transition-all">
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                      VISIT LIVE <ExternalLink className="ml-3 w-4 h-4" />
                    </a>
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" asChild className="w-fit border-white/20 text-white hover:bg-white hover:text-black rounded-xl font-bold uppercase tracking-[0.2em] px-8 h-12">
                    <Link href={`/portfolio/${item.id}`}>
                      VIEW WORK <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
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
