
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PenTool, Shirt, Gift, Sparkles, Hash, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <Image 
          src={PlaceHolderImages.find(i => i.id === 'arts-hero')?.imageUrl || ''}
          alt="Dezy Arts Hero"
          fill
          className="object-cover"
          priority
          data-ai-hint="print studio"
        />
        <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-white">
          <span className="text-accent font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Division: Design & Print</span>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-6">Dezy Arts</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            Where creativity meets physical craft. We specialize in bringing digital designs to life through premium printing and artisanal manufacturing.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={service.title} className="group bg-white p-10 rounded-3xl shadow-sm border border-border/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-8 group-hover:bg-accent group-hover:text-white transition-colors">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="font-headline text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {service.desc}
                </p>
                <div className="relative aspect-video rounded-xl overflow-hidden mb-6 bg-secondary">
                  <Image 
                    src={`https://picsum.photos/seed/${idx + 20}/600/400`}
                    alt={service.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    data-ai-hint={service.hint}
                  />
                </div>
                <Button variant="link" asChild className="p-0 text-accent font-bold h-auto hover:no-underline group/btn">
                  <Link href="/contact" className="flex items-center gap-2">Request Quote <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" /></Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mb-8">Need custom designs or bulk printing?</h2>
          <p className="text-white/60 mb-10 text-lg">
            We work with businesses and individuals to deliver high-quality physical products that stand out.
          </p>
          <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-white rounded-full px-10 h-14">
            <Link href="/contact">Start a Project</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
