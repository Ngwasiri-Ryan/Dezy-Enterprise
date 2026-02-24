
"use client";

import React from 'react';
import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  tag: string;
  color: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: "Derrick transformed our brand identity with a logo that perfectly captures our creative spirit. The attention to detail in the print work was exceptional, and our new business cards have sparked countless conversations.",
    name: "Nathan Rodriguez",
    role: "Founder, TechStart Media",
    tag: "BRAND DESIGN",
    color: "bg-[#FF6B35]" // Orange
  },
  {
    id: '2',
    quote: "The cinematic video production for our product launch exceeded all expectations. The lighting, editing, and overall mood were world-class. Dezy Studios is our go-to for all high-end media needs.",
    name: "Paula Kim",
    role: "Creative Director",
    tag: "VIDEO PRODUCTION",
    color: "bg-[#06A77D]" // Teal
  },
  {
    id: '3',
    quote: "Our wedding photos are breathtaking. Dezy Studios captured the emotions of the day in a way that feels like a high-end editorial shoot. We couldn't be happier with the results.",
    name: "James Anderson",
    role: "Private Client",
    tag: "PHOTOGRAPHY",
    color: "bg-[#9333EA]" // Purple
  },
  {
    id: '4',
    quote: "The screen printing quality on our company apparel is the best we've seen in the UK. Durable, vibrant, and delivered on time. They truly understand what quality craftsmanship means.",
    name: "Maria Santos",
    role: "Small Business Owner",
    tag: "SCREEN PRINTING",
    color: "bg-[#00D9FF]" // Cyan
  },
  {
    id: '5',
    quote: "Professional, visionary, and incredibly easy to work with. The graphic design team took our vague ideas and turned them into a masterpiece that stands out in a crowded market.",
    name: "Liam Harrison",
    role: "Marketing Head",
    tag: "GRAPHIC DESIGN",
    color: "bg-[#E63946]" // Red
  },
  {
    id: '6',
    quote: "The stone engraving for our memorial garden was handled with such care and precision. A beautiful tribute that will last generations. Thank you for your artisanal soul.",
    name: "Sarah Thompson",
    role: "Local Community Leader",
    tag: "STONE ENGRAVING",
    color: "bg-[#FF6B35]" // Orange
  }
];

interface TestimonialsProps {
  layout?: 'carousel' | 'grid';
  category?: 'Arts' | 'Studios' | 'All';
  title?: string;
  subtitle?: string;
}

export default function Testimonials({ 
  layout = 'carousel', 
  category = 'All',
  title = "Trusted by Creators & Businesses",
  subtitle = "Real stories from real clients who've experienced the Dezy difference"
}: TestimonialsProps) {
  
  const filteredTestimonials = category === 'All' 
    ? testimonials 
    : testimonials.filter(t => {
        if (category === 'Arts') return ['BRAND DESIGN', 'SCREEN PRINTING', 'GRAPHIC DESIGN', 'STONE ENGRAVING'].includes(t.tag);
        if (category === 'Studios') return ['VIDEO PRODUCTION', 'PHOTOGRAPHY'].includes(t.tag);
        return true;
      });

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const TestimonialCard = ({ item, isGrid = false }: { item: Testimonial, isGrid?: boolean }) => (
    <div className={cn(
      "relative bg-[#1A1A1A] rounded-[2rem] p-8 md:p-14 border border-white/5 transition-all duration-500 group",
      isGrid ? "h-full hover:-translate-y-2 hover:border-accent/20 hover:shadow-2xl hover:shadow-accent/5" : "max-w-4xl mx-auto"
    )}>
      <Quote className="w-12 h-12 md:w-16 md:h-16 text-accent/10 absolute top-6 left-6 md:top-10 md:left-10" />
      
      <div className="relative z-10">
        <p className="text-lg md:text-2xl text-white/90 leading-relaxed italic mb-8 md:mb-10 font-medium">
          "{item.quote}"
        </p>
        
        <div className="w-12 h-0.5 bg-accent/40 mb-8 md:mb-10" />
        
        <div className="flex items-center gap-4 md:gap-5">
          <div className={cn(
            "w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-white font-bold text-base md:text-lg tracking-tighter shrink-0 transition-transform duration-500 group-hover:scale-105",
            item.color
          )}>
            {getInitials(item.name)}
          </div>
          <div className="min-w-0">
            <h4 className="font-headline font-bold text-white text-base md:text-lg truncate">{item.name}</h4>
            <p className="text-white/40 text-xs md:text-sm mb-2 truncate">{item.role}</p>
            <span className="inline-block bg-accent/10 text-accent text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-2 py-1 md:px-3 md:py-1 rounded-md">
              {item.tag}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <header className={cn(
          "mb-12 md:mb-20",
          layout === 'carousel' ? "text-center" : "text-left"
        )}>
          <span className="text-accent font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-6 block">Client Feedback</span>
          <h2 className="font-headline text-3xl md:text-6xl font-bold text-white mb-6 md:mb-8 tracking-tighter">
            {title}
          </h2>
          <p className={cn(
            "text-white/40 text-base md:text-xl leading-relaxed max-w-2xl px-4",
            layout === 'carousel' ? "mx-auto" : "px-0"
          )}>
            {subtitle}
          </p>
        </header>

        {layout === 'carousel' ? (
          <div className="relative px-4 sm:px-12 md:px-0">
            <Carousel opts={{ loop: true }} className="w-full max-w-5xl mx-auto">
              <CarouselContent>
                {filteredTestimonials.map((item) => (
                  <CarouselItem key={item.id}>
                    <TestimonialCard item={item} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden sm:block">
                <CarouselPrevious className="absolute -left-12 lg:-left-20 bg-transparent border-white/10 text-white/40 hover:text-white hover:bg-white/5 h-12 w-12 md:h-14 md:w-14 rounded-full" />
                <CarouselNext className="absolute -right-12 lg:-right-20 bg-transparent border-white/10 text-white/40 hover:text-white hover:bg-white/5 h-12 w-12 md:h-14 md:w-14 rounded-full" />
              </div>
            </Carousel>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredTestimonials.map((item) => (
              <div key={item.id} className="animate-fade-in opacity-0 [animation-fill-mode:forwards]">
                <TestimonialCard item={item} isGrid />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
