
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Camera, MessageCircle, Instagram, Facebook, Code2, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import Testimonials from '@/components/sections/Testimonials';

export default function Home() {
  const featuredWorks = [
    { id: 1, title: 'Luxury Branding', category: 'Arts', img: PlaceHolderImages.find(i => i.id === 'design-portfolio-1'), color: 'text-[#FF6B35]', aspect: 'aspect-[4/5]' },
    { id: 2, title: 'Studio Series', category: 'Studios', img: PlaceHolderImages.find(i => i.id === 'photo-portfolio-1'), color: 'text-[#06A77D]', aspect: 'aspect-square' },
    { id: 3, title: 'Custom Merchandise', category: 'Arts', img: PlaceHolderImages.find(i => i.id === 'print-portfolio-1'), color: 'text-[#FF6B35]', aspect: 'aspect-[3/4]' },
    { id: 4, title: 'Cinematic Production', category: 'Studios', img: PlaceHolderImages.find(i => i.id === 'video-portfolio-1'), color: 'text-[#06A77D]', aspect: 'aspect-video' },
  ];

  return (
    <div className="relative overflow-hidden bg-background">
      {/* Global Grain Overlay */}
      <div className="fixed inset-0 z-[100] bg-grain pointer-events-none" />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={PlaceHolderImages.find(i => i.id === 'hero-bg')?.imageUrl || ''}
            alt="Hero Background"
            fill
            className="object-cover opacity-20 grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-3 py-2 px-5 rounded-full bg-white/5 border border-white/10 text-white/60 font-bold mb-10 animate-fade-in uppercase tracking-[0.4em] text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Creative Powerhouse in Derby, UK
          </div>
          <h1 className="font-headline text-7xl md:text-[120px] font-bold text-white mb-12 leading-[0.85] tracking-tighter animate-slide-up">
            DEZY <br/>
            <span className="text-gradient-arts italic">ENTERPRISE</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/40 mb-16 max-w-2xl mx-auto animate-slide-up [animation-delay:200ms] leading-relaxed font-medium">
            Where craftsmanship meets cinematic production. Elevating brands through sophisticated visual storytelling.
          </p>
          
          <div className="flex flex-col gap-10 animate-slide-up [animation-delay:400ms]">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" asChild className="bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white min-w-[240px] h-16 rounded-2xl font-bold text-lg shadow-2xl shadow-[#FF6B35]/20 group">
                <Link href="/portfolio">VIEW OUR WORK <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" /></Link>
              </Button>
              <Button size="lg" asChild className="bg-[#25D366] hover:bg-[#1FAF58] text-white min-w-[240px] h-16 rounded-2xl font-bold text-lg shadow-2xl shadow-[#25D366]/20 transition-all hover:scale-[1.02]">
                <a href="https://wa.link/o0x965" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 w-5 h-5" /> WHATSAPP US
                </a>
              </Button>
            </div>

            <div className="flex flex-col items-center gap-5">
               <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">Connect with our journey</span>
               <div className="flex items-center gap-6">
                  {[
                    { icon: Instagram, href: "https://instagram.com/dezyarts" },
                    { icon: Facebook, href: "https://facebook.com/DezyStudios" },
                    { icon: MessageCircle, href: "https://wa.link/o0x965" },
                  ].map((social, i) => (
                    <a 
                      key={i} 
                      href={social.href} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 hover:border-white/20 transition-all duration-300 hover:scale-110"
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
               </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
           <span className="text-[10px] font-bold uppercase tracking-[0.5em]">Scroll Down</span>
           <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Division Split Showcase */}
      <section className="py-40 bg-background border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Dezy Arts */}
            <Link href="/arts" className="group relative h-[700px] rounded-[3.5rem] overflow-hidden shadow-2xl transition-all duration-700">
              <Image 
                src={PlaceHolderImages.find(i => i.id === 'arts-hero')?.imageUrl || ''} 
                alt="Dezy Arts" 
                fill 
                className="object-cover transition-transform group-hover:scale-105 duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity" />
              <div className="absolute bottom-16 left-16 right-16 z-10">
                <div className="w-16 h-16 bg-[#FF6B35] rounded-2xl flex items-center justify-center mb-10 shadow-2xl shadow-[#FF6B35]/30">
                  <Sparkles className="text-white w-8 h-8" />
                </div>
                <h3 className="font-headline text-5xl font-bold text-white mb-6">DEZY ARTS</h3>
                <p className="text-white/50 text-xl mb-10 max-w-sm leading-relaxed">Artisanal design, screen printing, and handcrafted physical goods with premium finishes.</p>
                <div className="flex items-center gap-4 text-[#FF6B35] font-bold uppercase tracking-[0.3em] text-sm">
                  EXPLORE CRAFT <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-3" />
                </div>
              </div>
            </Link>

            {/* Dezy Studios */}
            <Link href="/studios" className="group relative h-[700px] rounded-[3.5rem] overflow-hidden shadow-2xl transition-all duration-700">
              <Image 
                src={PlaceHolderImages.find(i => i.id === 'studios-hero')?.imageUrl || ''} 
                alt="Dezy Studios" 
                fill 
                className="object-cover transition-transform group-hover:scale-105 duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity" />
              <div className="absolute bottom-16 left-16 right-16 z-10">
                <div className="w-16 h-16 bg-[#06A77D] rounded-2xl flex items-center justify-center mb-10 shadow-2xl shadow-[#06A77D]/30">
                  <Camera className="text-white w-8 h-8" />
                </div>
                <h3 className="font-headline text-5xl font-bold text-white mb-6">DEZY STUDIOS</h3>
                <p className="text-white/50 text-xl mb-10 max-w-sm leading-relaxed">High-end photography and cinematic video production for the modern luxury brand.</p>
                <div className="flex items-center gap-4 text-[#06A77D] font-bold uppercase tracking-[0.3em] text-sm">
                  EXPLORE MEDIA <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-3" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Web Development Section */}
      <section className="py-40 bg-background relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="bg-card p-12 md:p-24 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center gap-20">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#06A77D]/5 blur-[120px] pointer-events-none" />
            <div className="lg:w-3/5 relative z-10">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 rounded-2xl bg-[#06A77D]/10 flex items-center justify-center text-[#06A77D]">
                  <Code2 className="w-8 h-8" />
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/20">
                  <Handshake className="w-6 h-6" />
                </div>
              </div>
              <span className="text-[#06A77D] font-bold tracking-[0.5em] uppercase text-[10px] mb-6 block">In partnership with Ngwasiri Ryan</span>
              <h2 className="font-headline text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">Digital Experiences <br/><span className="text-white/30 italic">Built for the Web</span></h2>
              <p className="text-white/40 text-xl leading-relaxed font-medium mb-12 max-w-2xl">
                We bring your visual identity to life online. In collaboration with lead developer Ngwasiri Ryan, we extend our creative services into the digital realm, building high-performance websites that are as functional as they are beautiful.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
                {["Custom Design", "E-commerce", "Performance"].map(f => (
                  <div key={f} className="flex items-center gap-3 text-white/60 text-sm font-bold uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#06A77D]" /> {f}
                  </div>
                ))}
              </div>
              <Button size="lg" asChild className="bg-[#06A77D] hover:bg-[#06A77D]/90 text-white rounded-2xl px-12 h-16 font-bold text-lg shadow-2xl shadow-[#06A77D]/20 transition-all hover:scale-105">
                <Link href="/services/web-development">EXPLORE WEB SERVICES</Link>
              </Button>
            </div>
            <div className="lg:w-2/5 relative">
              <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 rotate-3 group-hover:rotate-0 transition-transform duration-1000">
                <Image 
                  src="https://picsum.photos/seed/web-home/800/800" 
                  alt="Web Development Showcase" 
                  fill 
                  className="object-cover grayscale group-hover:grayscale-0 transition-all"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-background border border-white/5 p-8 rounded-3xl shadow-2xl backdrop-blur-xl max-w-[240px]">
                <div className="w-12 h-12 rounded-full bg-[#06A77D] flex items-center justify-center text-white font-bold mb-4">NR</div>
                <p className="text-white font-bold text-lg leading-tight mb-1">Ngwasiri Ryan</p>
                <p className="text-white/30 text-[9px] font-bold uppercase tracking-widest">Lead Digital Partner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="py-40">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-24">
            <div>
              <span className="text-accent font-bold tracking-[0.5em] uppercase text-[10px] mb-6 block">Selected Projects</span>
              <h2 className="font-headline text-6xl font-bold text-white">VISUAL IMPACT</h2>
            </div>
            <Button variant="link" asChild className="text-white p-0 font-bold h-auto hover:no-underline group text-[10px] uppercase tracking-[0.4em]">
              <Link href="/portfolio" className="flex items-center gap-3">ALL PROJECTS <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {featuredWorks.map((work) => (
              <div key={work.id} className="group flex flex-col gap-6">
                <div className={cn("relative overflow-hidden rounded-[2.5rem] bg-card border border-white/5 transition-all duration-700 group-hover:-translate-y-4", work.aspect)}>
                  <Image
                    src={work.img?.imageUrl || ''}
                    alt={work.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <span className={cn("text-[10px] font-bold uppercase tracking-[0.4em] mb-2", work.color)}>{work.category}</span>
                    <h4 className="text-white font-headline text-2xl font-bold">{work.title}</h4>
                  </div>
                </div>
                <div className="px-4">
                   <h4 className="text-white/80 font-bold text-xl mb-1">{work.title}</h4>
                   <p className="text-white/20 text-[10px] uppercase tracking-widest font-bold">{work.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials layout="carousel" />

      {/* Modern CTA */}
      <section className="py-40">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="bg-card rounded-[4rem] p-16 md:p-32 text-center relative overflow-hidden border border-white/5 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[120px] pointer-events-none" />
            <h2 className="font-headline text-6xl md:text-[100px] font-bold text-white mb-10 tracking-tighter">LET'S BUILD THE <br/><span className="italic opacity-50 font-light">REMARKABLE</span></h2>
            <p className="text-white/30 text-xl mb-16 max-w-xl mx-auto leading-relaxed font-medium">
              Accepting new collaborations for the upcoming creative season.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" asChild className="bg-white text-black hover:bg-white/90 h-20 rounded-3xl px-16 font-bold text-xl shadow-2xl transition-all hover:scale-105">
                <Link href="/contact">START A PROJECT</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/10 text-white hover:bg-white/5 h-20 rounded-3xl px-16 font-bold text-xl backdrop-blur-sm transition-all hover:scale-105">
                <a href="https://wa.link/o0x965" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-3 w-6 h-6 text-[#25D366]" /> WHATSAPP
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
