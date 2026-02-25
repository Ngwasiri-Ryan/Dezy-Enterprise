
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, Video, Clapperboard, MonitorPlay, Users, ArrowRight, MessageCircle, Phone, Mail, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Testimonials from '@/components/sections/Testimonials';

export default function StudiosPage() {
  const services = [
    { title: 'Photography', icon: Camera, desc: 'Portrait, event, lifestyle, and high-end product photography that captures the perfect moment.', hint: 'photography' },
    { title: 'Videography', icon: Video, desc: 'Promotional videos, event coverage, and storytelling through cinematic visuals.', hint: 'videography' },
    { title: 'Editing & Retouching', icon: MonitorPlay, desc: 'Professional post-production to ensure every image and frame looks its absolute best.', hint: 'video editing' },
    { 
      title: 'Web Development', 
      icon: Code2, 
      desc: 'High-performance digital solutions by Ngwasiri Ryan. Custom websites that bring your visual brand to life online.', 
      isPartner: true,
      hint: 'web development' 
    },
    { title: 'Brand Campaigns', icon: Clapperboard, desc: 'Comprehensive creative direction and visual production for marketing campaigns.', hint: 'marketing' },
    { title: 'Social Content', icon: Users, desc: 'Short-form, engaging video content optimized for TikTok, Reels, and YouTube.', hint: 'social media' },
  ];

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative min-h-[60vh] lg:h-[80vh] flex items-center overflow-hidden py-20 lg:py-0">
        <Image 
          src={PlaceHolderImages.find(i => i.id === 'studios-hero')?.imageUrl || ''}
          alt="Dezy Studios Hero"
          fill
          className="object-cover grayscale"
          priority
        />
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]" />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 text-white text-center w-full">
          <span className="text-[#06A77D] font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-6 block">Division: Visual Media & Production</span>
          <h1 className="font-headline text-5xl sm:text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-[0.9]">
            DEZY <span className="text-[#06A77D] italic">STUDIOS</span>
          </h1>
          <p className="text-lg md:text-2xl text-white/60 max-w-2xl mx-auto leading-relaxed font-medium">
            Cinematic visuals that capture the essence of your story. High-end production for the modern age.
          </p>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center mb-24 md:mb-32">
            <div className="order-2 lg:order-1">
              <span className="text-[#06A77D] font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase text-[9px] md:text-[10px] mb-6 block">Visionary Production</span>
              <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-8 md:mb-10 leading-[1.1]">The Art of <br/>Visual Narrative</h2>
              <p className="text-lg md:text-xl text-white/40 mb-10 md:mb-12 leading-relaxed font-medium">
                At Dezy Studios, we curate moods and craft visual narratives that resonate. Whether you need professional portraits, a full-scale commercial production, or a high-performance digital showcase, our team brings technical mastery and creative vision.
              </p>
              <div className="grid grid-cols-2 gap-4 md:gap-8">
                <div className="bg-card p-6 md:p-10 rounded-[2rem] border border-white/5">
                  <p className="text-3xl md:text-4xl font-bold text-[#06A77D] mb-2 tracking-tighter">500+</p>
                  <p className="text-[8px] md:text-[10px] text-muted-foreground font-bold uppercase tracking-[0.2em] md:tracking-[0.3em]">Sessions Booked</p>
                </div>
                <div className="bg-card p-6 md:p-10 rounded-[2rem] border border-white/5">
                  <p className="text-3xl md:text-4xl font-bold text-[#06A77D] mb-2 tracking-tighter">10k+</p>
                  <p className="text-[8px] md:text-[10px] text-muted-foreground font-bold uppercase tracking-[0.2em] md:tracking-[0.3em]">Images Delivered</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-[4/5] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl border border-white/5 order-1 lg:order-2 w-full max-w-md mx-auto lg:max-w-none">
              <Image 
                src={PlaceHolderImages.find(i => i.id === 'photo-portfolio-1')?.imageUrl || ''}
                alt="Studio Work"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>

          <h3 className="font-headline text-3xl md:text-4xl font-bold mb-12 md:mb-20 text-center text-white">Studio Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {services.map((service, idx) => (
              <div key={service.title} className="group bg-card p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-white/5 hover:border-[#06A77D]/30 transition-all duration-700 relative overflow-hidden">
                {service.isPartner && (
                  <div className="absolute top-6 right-6 md:top-8 md:right-8 px-2.5 py-1 rounded-full bg-[#06A77D]/10 border border-[#06A77D]/20 text-[#06A77D] text-[8px] md:text-[10px] font-bold uppercase tracking-widest">
                    Partner Service
                  </div>
                )}
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/5 flex items-center justify-center mb-8 md:mb-10 group-hover:bg-[#06A77D] group-hover:text-white transition-all duration-500">
                  <service.icon className="w-8 h-8 md:w-10 md:h-10" />
                </div>
                <h4 className="text-2xl md:text-3xl font-headline font-bold mb-4 md:mb-6 text-white">{service.title}</h4>
                <p className="text-white/40 text-base md:text-lg leading-relaxed mb-8 md:mb-10 font-medium">
                  {service.desc}
                </p>
                <div className="relative aspect-video rounded-2xl md:rounded-3xl overflow-hidden bg-secondary border border-white/5 mb-8">
                   <Image 
                    src={`https://picsum.photos/seed/${idx + 50}/600/400`}
                    alt={service.title}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105"
                  />
                </div>
                {service.title === 'Web Development' && (
                  <Button variant="link" asChild className="p-0 text-[#06A77D] font-bold h-auto hover:no-underline group/btn uppercase tracking-[0.2em] text-[9px] md:text-[10px]">
                    <Link href="/services/web-development" className="flex items-center gap-3">EXPLORE DIGITAL <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-2" /></Link>
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials 
        category="Studios" 
        layout="carousel"
        title="Cinematic Social Proof"
        subtitle="Visual stories from the brands and individuals captured by Dezy Studios."
      />

      {/* Book Now */}
      <section className="py-24 md:py-40 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#06A77D]/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="text-[#06A77D] font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-8 block">Book a Session</span>
          <h2 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-8 md:mb-10 tracking-tight leading-none">Ready for your <br/><span className="italic opacity-50">close-up?</span></h2>
          <p className="text-white/40 mb-12 md:mb-16 text-lg md:text-xl leading-relaxed font-medium">
            We are currently booking sessions for the upcoming season. Let's capture something unforgettable together.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <Button size="lg" asChild className="w-full sm:w-auto bg-[#06A77D] hover:bg-[#06A77D]/90 text-white rounded-2xl md:rounded-3xl px-10 md:px-14 h-16 md:h-20 text-lg md:text-xl font-bold shadow-2xl shadow-[#06A77D]/20 group transition-all hover:scale-105">
              <Link href="/contact">START PROJECT <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto border-white/10 text-white hover:bg-white/5 h-16 md:h-20 rounded-2xl md:rounded-3xl px-10 md:px-12 font-bold text-lg md:text-xl backdrop-blur-sm transition-all hover:scale-105">
              <a href="https://wa.link/o0x965" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-3 w-6 h-6 text-[#25D366]" /> WHATSAPP
              </a>
            </Button>
          </div>
          <div className="mt-16 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-8 md:gap-10">
            <a href="tel:+447857369910" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors group">
              <Phone className="w-5 h-5 text-[#06A77D] group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm tracking-widest">+44 7857 369910</span>
            </a>
            <a href="mailto:info@dezyenterprise.com" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors group">
              <Mail className="w-5 h-5 text-[#06A77D] group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm tracking-widest">info@dezyenterprise.com</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
