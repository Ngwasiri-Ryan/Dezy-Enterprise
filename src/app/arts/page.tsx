
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PenTool, Shirt, Gift, Sparkles, Hash, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Testimonials from '@/components/sections/Testimonials';

export default function ArtsPage() {
  const services = [
    { title: 'Graphic Design', icon: PenTool, desc: 'Logo design, full brand identity, social media graphics, and professional marketing materials.', hint: 'graphic design' },
    { title: 'Screen Printing', icon: Shirt, desc: 'High-quality custom apparel for brands, events, and individual clients with durable finishes.', hint: 'screen printing' },
    { title: 'Custom Merchandise', icon: Gift, desc: 'Unique mugs, phone cases, and personalized gifts crafted to leave a lasting impression.', hint: 'custom merchandise' },
    { title: 'Resin Art', icon: Sparkles, desc: 'Bespoke decorative pieces and functional art made from premium resin with artistic flair.', hint: 'resin art' },
    { title: 'Stone Engraving', icon: Hash, desc: 'Precision engraving on decorative and memorial stones, capturing memories forever.', hint: 'engraving' },
  ];

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <Image 
          src={PlaceHolderImages.find(i => i.id === 'arts-hero')?.imageUrl || ''}
          alt="Dezy Arts Hero"
          fill
          className="object-cover grayscale"
          priority
        />
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]" />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 text-white w-full">
          <span className="text-[#FF6B35] font-bold tracking-[0.5em] uppercase text-[10px] mb-6 block">Division: Design & Print</span>
          <h1 className="font-headline text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-[0.9]">
            DEZY <span className="text-[#FF6B35] italic">ARTS</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-2xl leading-relaxed">
            Where craftsmanship meets high-end design. We specialize in bringing digital concepts to the physical world.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, idx) => (
              <div key={service.title} className="group bg-card p-12 rounded-[2.5rem] border border-white/5 hover:border-[#FF6B35]/30 transition-all duration-500">
                <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mb-10 group-hover:bg-[#FF6B35] group-hover:text-white transition-all duration-500">
                  <service.icon className="w-10 h-10" />
                </div>
                <h3 className="font-headline text-3xl font-bold mb-6 text-white">{service.title}</h3>
                <p className="text-white/40 text-lg leading-relaxed mb-10">
                  {service.desc}
                </p>
                <div className="relative aspect-video rounded-[1.5rem] overflow-hidden mb-8 bg-secondary border border-white/5">
                  <Image 
                    src={`https://picsum.photos/seed/${idx + 20}/600/400`}
                    alt={service.title}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105"
                  />
                </div>
                <Button variant="link" asChild className="p-0 text-[#FF6B35] font-bold h-auto hover:no-underline group/btn uppercase tracking-[0.2em] text-sm">
                  <Link href="/contact" className="flex items-center gap-3">GET A QUOTE <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-2" /></Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials 
        category="Arts" 
        layout="carousel"
        title="Artisanal Excellence"
        subtitle="Hear from the brands and individuals who trust our design and print expertise."
      />

      {/* CTA */}
      <section className="py-32 bg-background border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-10 tracking-tight">Need Precision Design or Bulk Printing?</h2>
          <p className="text-white/40 mb-14 text-xl leading-relaxed">
            From luxury brand identities to large-scale apparel runs, we deliver quality that stands the test of time.
          </p>
          <Button size="lg" asChild className="bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white rounded-[2rem] px-14 h-20 text-xl font-bold shadow-2xl shadow-[#FF6B35]/20">
            <Link href="/contact">START A PROJECT</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
