
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PenTool, Shirt, Gift, Sparkles, Hash, ArrowRight, MessageCircle, Phone, Mail } from 'lucide-react';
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
      <section className="relative min-h-[60vh] lg:h-[80vh] flex items-center overflow-hidden py-20 lg:py-0">
        <Image 
          src={PlaceHolderImages.find(i => i.id === 'arts-hero')?.imageUrl || ''}
          alt="Dezy Arts Hero"
          fill
          className="object-cover grayscale"
          priority
        />
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]" />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 text-white w-full">
          <span className="text-[#FF6B35] font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-6 block">Division: Design & Print</span>
          <h1 className="font-headline text-5xl sm:text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-[0.9]">
            DEZY <span className="text-[#FF6B35] italic">ARTS</span>
          </h1>
          <p className="text-lg md:text-2xl text-white/60 max-w-2xl leading-relaxed font-medium">
            Where craftsmanship meets high-end design. We specialize in bringing digital concepts to the physical world.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {services.map((service, idx) => (
              <div key={service.title} className="group bg-card p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-white/5 hover:border-[#FF6B35]/30 transition-all duration-700">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/5 flex items-center justify-center mb-8 md:mb-10 group-hover:bg-[#FF6B35] group-hover:text-white transition-all duration-500">
                  <service.icon className="w-8 h-8 md:w-10 md:h-10" />
                </div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white">{service.title}</h3>
                <p className="text-white/40 text-base md:text-lg leading-relaxed mb-8 md:mb-10 font-medium">
                  {service.desc}
                </p>
                <div className="relative aspect-video rounded-2xl md:rounded-3xl overflow-hidden mb-8 bg-secondary border border-white/5">
                  <Image 
                    src={`https://picsum.photos/seed/${idx + 20}/600/400`}
                    alt={service.title}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105"
                  />
                </div>
                <Button variant="link" asChild className="p-0 text-[#FF6B35] font-bold h-auto hover:no-underline group/btn uppercase tracking-[0.2em] text-[9px] md:text-[10px]">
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

      {/* Division CTA */}
      <section className="py-24 md:py-40 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35]/10 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="text-[#FF6B35] font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-8 block">Start a Craft Project</span>
          <h2 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-8 md:mb-10 tracking-tight leading-none">Ready to bring your <br/><span className="italic opacity-50">vision to life?</span></h2>
          <p className="text-white/40 mb-12 md:mb-16 text-lg md:text-xl leading-relaxed font-medium">
            From luxury brand identities to large-scale apparel runs, we deliver quality that stands the test of time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <Button size="lg" asChild className="w-full sm:w-auto bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white rounded-2xl md:rounded-3xl px-10 md:px-14 h-16 md:h-20 text-lg md:text-xl font-bold shadow-2xl shadow-[#FF6B35]/20 group">
              <Link href="/contact">DISCUSS PROJECT <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto border-white/10 text-white hover:bg-white/5 h-16 md:h-20 rounded-2xl md:rounded-3xl px-10 md:px-12 font-bold text-lg md:text-xl backdrop-blur-sm">
              <a href="https://wa.link/o0x965" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-3 w-6 h-6 text-[#25D366]" /> WHATSAPP
              </a>
            </Button>
          </div>
          <div className="mt-16 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-8 md:gap-10">
            <a href="tel:+447857369910" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors group">
              <Phone className="w-5 h-5 text-[#FF6B35] group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm tracking-widest">+44 7857 369910</span>
            </a>
            <a href="mailto:info@dezyenterprise.com" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors group">
              <Mail className="w-5 h-5 text-[#FF6B35] group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm tracking-widest">info@dezyenterprise.com</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
