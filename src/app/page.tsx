import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Camera, Layers, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export default function Home() {
  const featuredWorks = [
    { id: 1, title: 'Luxury Branding', category: 'Arts', img: PlaceHolderImages.find(i => i.id === 'design-portfolio-1'), color: 'text-[#FF6B35]' },
    { id: 2, title: 'Studio Series', category: 'Studios', img: PlaceHolderImages.find(i => i.id === 'photo-portfolio-1'), color: 'text-[#06A77D]' },
    { id: 3, title: 'Custom Merchandise', category: 'Arts', img: PlaceHolderImages.find(i => i.id === 'print-portfolio-1'), color: 'text-[#FF6B35]' },
    { id: 4, title: 'Cinematic Production', category: 'Studios', img: PlaceHolderImages.find(i => i.id === 'video-portfolio-1'), color: 'text-[#06A77D]' },
  ];

  return (
    <div className="overflow-hidden bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={PlaceHolderImages.find(i => i.id === 'hero-bg')?.imageUrl || ''}
            alt="Hero Background"
            fill
            className="object-cover opacity-30 grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
          <div className="absolute inset-0 bg-grain" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 py-2 px-6 rounded-full bg-white/5 border border-white/10 text-white/80 font-medium mb-8 animate-fade-in uppercase tracking-[0.3em] text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Creative Powerhouse in Derby, UK
          </div>
          <h1 className="font-headline text-6xl md:text-8xl lg:text-[100px] font-bold text-white mb-10 leading-[0.9] tracking-tighter animate-slide-up [animation-delay:200ms]">
            DEZY <span className="text-gradient-arts italic">ENTERPRISE</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 mb-14 max-w-2xl mx-auto animate-slide-up [animation-delay:400ms] font-medium leading-relaxed">
            Elevating brands through sophisticated design and high-end visual production.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-slide-up [animation-delay:600ms]">
            <Button size="lg" asChild className="bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white min-w-[220px] h-16 rounded-2xl font-bold text-lg shadow-2xl shadow-[#FF6B35]/20 group">
              <Link href="/portfolio">VIEW OUR WORK <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white/20 text-white hover:bg-white/10 min-w-[220px] h-16 rounded-2xl font-bold text-lg backdrop-blur-sm">
              <Link href="/contact">LET'S TALK</Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
           <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Scroll</span>
           <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Division Showcase */}
      <section className="py-32 relative bg-background">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
            <div className="max-w-2xl">
              <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Specializations</span>
              <h2 className="font-headline text-5xl md:text-6xl font-bold text-white leading-tight">Dual Power in <br/>Visual Storytelling</h2>
            </div>
            <p className="text-white/40 text-lg md:text-xl max-w-sm">
              We separate our crafts to deliver focused excellence across digital and physical mediums.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Dezy Arts */}
            <Link href="/arts" className="group relative h-[600px] rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:scale-[1.02]">
              <Image 
                src={PlaceHolderImages.find(i => i.id === 'arts-hero')?.imageUrl || ''} 
                alt="Dezy Arts" 
                fill 
                className="object-cover transition-transform group-hover:scale-110 duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-12 left-12 right-12 z-10">
                <div className="w-16 h-16 bg-[#FF6B35] rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-[#FF6B35]/30">
                  <Sparkles className="text-white w-8 h-8" />
                </div>
                <h3 className="font-headline text-4xl font-bold text-white mb-4">DEZY ARTS</h3>
                <p className="text-white/60 text-lg mb-8 max-w-sm">Crafting premium identities through graphic design, screen printing, and artisanal crafts.</p>
                <div className="flex items-center gap-3 text-[#FF6B35] font-bold uppercase tracking-[0.2em] text-sm">
                  Explore Craft <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                </div>
              </div>
            </Link>

            {/* Dezy Studios */}
            <Link href="/studios" className="group relative h-[600px] rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:scale-[1.02]">
              <Image 
                src={PlaceHolderImages.find(i => i.id === 'studios-hero')?.imageUrl || ''} 
                alt="Dezy Studios" 
                fill 
                className="object-cover transition-transform group-hover:scale-110 duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-12 left-12 right-12 z-10">
                <div className="w-16 h-16 bg-[#06A77D] rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-[#06A77D]/30">
                  <Camera className="text-white w-8 h-8" />
                </div>
                <h3 className="font-headline text-4xl font-bold text-white mb-4">DEZY STUDIOS</h3>
                <p className="text-white/60 text-lg mb-8 max-sm">Capturing professional narratives with high-end photography and cinematic production.</p>
                <div className="flex items-center gap-3 text-[#06A77D] font-bold uppercase tracking-[0.2em] text-sm">
                  Explore Media <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work Grid */}
      <section className="py-32 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div>
              <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Selected Works</span>
              <h2 className="font-headline text-5xl font-bold text-white">Visual Impact</h2>
            </div>
            <Button variant="link" asChild className="text-white p-0 font-bold h-auto hover:no-underline group text-sm uppercase tracking-[0.3em]">
              <Link href="/portfolio" className="flex items-center gap-3">ALL PROJECTS <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredWorks.map((work) => (
              <div key={work.id} className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-card border border-white/5 transition-all duration-500 hover:-translate-y-3">
                <Image
                  src={work.img?.imageUrl || ''}
                  alt={work.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className={cn("text-[10px] font-bold uppercase tracking-[0.3em] mb-2", work.color)}>{work.category}</span>
                  <h4 className="text-white font-headline text-2xl font-bold">{work.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-6">
        <div className="max-w-[1400px] mx-auto bg-card rounded-[4rem] overflow-hidden relative border border-white/5">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 blur-[120px] pointer-events-none" />
          <div className="relative z-10 p-16 md:p-32 text-center">
            <h2 className="font-headline text-5xl md:text-7xl font-bold text-white mb-10 tracking-tighter">Ready to Build <br/>the Remarkable?</h2>
            <p className="text-white/40 text-xl mb-16 max-w-xl mx-auto leading-relaxed">
              We're currently accepting new projects. Let's combine our crafts to bring your vision to life.
            </p>
            <Button size="lg" asChild className="bg-white hover:bg-white/90 text-black h-20 rounded-[2rem] px-12 transition-all font-bold text-xl shadow-2xl hover:scale-105">
              <Link href="/contact">START A CONVERSATION</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
