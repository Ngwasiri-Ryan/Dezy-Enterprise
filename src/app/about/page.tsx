
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Target, Heart, Zap, Award, Globe, Sparkles, Milestone, Code2, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Testimonials from '@/components/sections/Testimonials';

export default function AboutPage() {
  const values = [
    { title: 'Excellence', icon: Award, desc: 'Every project is a chance to redefine visual standards.' },
    { title: 'Global Identity', icon: Globe, desc: 'Rooted in Cameroon, operating internationally from the UK.' },
    { title: 'Artisanal Soul', icon: Heart, desc: 'We value the human touch in every digital and physical piece.' },
    { title: 'Future-Focused', icon: Zap, desc: 'Blending traditional craft with next-generation production.' },
  ];

  const timeline = [
    { year: '2018', title: 'The Genesis', desc: 'Founded in Buea, Cameroon as a small design studio focused on brand identity.' },
    { year: '2020', title: 'The Expansion', desc: 'Relocated to Derby, United Kingdom, bringing a rich cultural perspective to the UK creative scene.' },
    { year: '2022', title: 'Dual Power', desc: 'Formally split into Dezy Arts and Dezy Studios to offer specialized creative excellence.' },
    { year: 'Today', title: 'Global Impact', desc: 'Serving a diverse portfolio of luxury brands and passionate individuals worldwide.' },
  ];

  return (
    <div className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="fixed inset-0 z-0 bg-grain pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <header className="mb-20 md:mb-32 max-w-4xl">
          <span className="text-accent font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-6 md:mb-8 block">Our Story</span>
          <h1 className="font-headline text-5xl sm:text-7xl md:text-9xl font-bold text-white mb-8 md:mb-12 tracking-tighter leading-none">CRAFTED IN CAMEROON. <br/><span className="opacity-30">REFINED IN THE UK.</span></h1>
        </header>

        {/* Journey Grid */}
        <section className="grid lg:grid-cols-2 gap-12 md:gap-24 items-center mb-24 md:mb-40">
          <div className="space-y-8 md:space-y-10 text-lg md:text-xl text-white/40 leading-relaxed font-medium">
            <p>
              Dezy Enterprise started as a dream in Buea, Cameroon. Our founder’s vision was simple: to create a hub where art and technology could coexist, producing visuals that didn't just look good, but felt meaningful.
            </p>
            <p>
              In 2020, we brought that vision to Derby, United Kingdom. Since then, we've grown from a small design studio into a multi-divisional creative enterprise, serving clients across the UK and internationally.
            </p>
            <p>
              Today, Dezy Arts and Dezy Studios stand as testaments to our dedication to craftsmanship. We combine traditional techniques like screen printing and stone engraving with cutting-edge visual production and graphic design.
            </p>
          </div>
          <div className="relative aspect-[3/4] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl border border-white/5 w-full max-w-md mx-auto lg:max-w-none">
             <Image 
              src={PlaceHolderImages.find(i => i.id === 'founder-portrait')?.imageUrl || ''}
              alt="Founder Portrait"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              data-ai-hint="professional portrait"
            />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-12 md:left-12 md:right-12 bg-black/40 backdrop-blur-2xl p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/10">
              <p className="text-white font-bold text-xl md:text-2xl mb-1">Derrick Binda</p>
              <p className="text-white/40 text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Founder & Creative Director</p>
            </div>
          </div>
        </section>

        {/* Partnership Section */}
        <section className="mb-24 md:mb-40">
          <div className="flex items-center gap-4 md:gap-6 mb-12 md:mb-20">
            <Handshake className="w-8 h-8 md:w-10 md:h-10 text-[#06A77D]" />
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">CREATIVE PARTNERSHIPS</h2>
          </div>
          <div className="bg-card p-8 md:p-20 rounded-[2.5rem] md:rounded-[4rem] border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#06A77D]/5 blur-[120px] pointer-events-none" />
            <div className="grid lg:grid-cols-3 gap-12 md:gap-16 items-center relative z-10">
              <div className="lg:col-span-2 text-center lg:text-left">
                <p className="text-white/40 text-lg md:text-xl leading-relaxed font-medium mb-8 md:mb-10">
                  In partnership with lead developer <span className="text-white">Ngwasiri Ryan</span>, we extend our creative services into the digital realm. Ryan brings technical mastery that matches our creative excellence, ensuring your digital home is as beautifully functional as it is visually stunning.
                </p>
                <Button size="lg" asChild className="w-full sm:w-auto bg-[#06A77D] hover:bg-[#06A77D]/90 text-white rounded-2xl px-10 h-14 md:h-16 font-bold shadow-2xl shadow-[#06A77D]/20 transition-all hover:scale-105">
                  <Link href="/services/web-development">EXPLORE DIGITAL SERVICES</Link>
                </Button>
              </div>
              <div className="bg-background/50 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-white/10 text-center">
                <div className="w-20 h-24 md:w-24 md:h-24 rounded-full bg-gradient-to-tr from-[#06A77D] to-[#00D9FF] flex items-center justify-center text-white font-bold text-2xl md:text-3xl mb-6 mx-auto border-4 border-white/5 shadow-2xl">
                  NR
                </div>
                <h4 className="text-white text-xl font-bold mb-1">Ngwasiri Ryan</h4>
                <p className="text-[#06A77D] text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Lead Digital Partner</p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="mb-24 md:mb-40">
          <div className="flex items-center gap-4 md:gap-6 mb-12 md:mb-20">
            <Milestone className="w-8 h-8 md:w-10 md:h-10 text-accent" />
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">THE JOURNEY</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
            {timeline.map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="h-px w-full bg-white/10 mb-8 md:mb-10 group-hover:bg-accent transition-colors duration-500" />
                <span className="text-accent font-bold text-4xl md:text-5xl tracking-tighter block mb-4 md:mb-6">{item.year}</span>
                <h4 className="text-white text-xl md:text-2xl font-bold mb-3 md:mb-4">{item.title}</h4>
                <p className="text-white/30 text-sm md:text-base leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Values Split */}
        <section className="grid lg:grid-cols-2 gap-8 md:gap-10 mb-24 md:mb-40">
          <div className="bg-primary text-black p-10 md:p-24 rounded-[2.5rem] md:rounded-[3.5rem] flex flex-col justify-between min-h-[400px] lg:h-[600px]">
            <div>
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-black flex items-center justify-center mb-8 md:mb-10">
                <Target className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6 md:mb-8">OUR MISSION</h2>
              <p className="text-black/60 text-lg md:text-xl leading-relaxed">
                To empower brands with a unique visual identity that blends artisanal craftsmanship with modern digital innovation.
              </p>
            </div>
            <Button size="lg" asChild className="w-full sm:w-fit h-14 md:h-16 rounded-xl md:rounded-2xl bg-black text-white px-10 hover:scale-105 transition-all mt-8">
              <Link href="/contact">JOIN OUR MISSION</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
             {values.map((v) => (
               <div key={v.title} className="bg-card p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] border border-white/5 flex flex-col justify-end hover:border-accent/30 transition-all duration-500 min-h-[240px]">
                 <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-white/5 flex items-center justify-center mb-6 md:mb-8">
                   <v.icon className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                 </div>
                 <h4 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">{v.title}</h4>
                 <p className="text-white/30 text-xs md:text-sm leading-relaxed">{v.desc}</p>
               </div>
             ))}
          </div>
        </section>

        {/* Testimonials Grid */}
        <Testimonials 
          layout="grid" 
          title="Trusted by Creators & Businesses" 
          subtitle="Real stories from our global community who've experienced the Dezy difference." 
        />

        {/* CTA */}
        <section className="text-center py-16 md:py-20 border-t border-white/5 mt-20">
          <h2 className="font-headline text-5xl md:text-8xl font-bold mb-10 md:mb-12 text-white tracking-tighter">READY TO <br/>COLLABORATE?</h2>
          <Button size="lg" asChild className="w-full sm:w-auto rounded-full px-12 md:px-16 h-16 md:h-20 bg-accent hover:bg-accent/90 text-white text-lg md:text-xl font-bold transition-all hover:scale-105">
            <Link href="/contact">WORK WITH US</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
