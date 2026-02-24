
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, Video, Clapperboard, MonitorPlay, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function StudiosPage() {
  const services = [
    { title: 'Photography', icon: Camera, desc: 'Portrait, event, lifestyle, and high-end product photography that captures the perfect moment.', hint: 'photography' },
    { title: 'Videography', icon: Video, desc: 'Promotional videos, event coverage, and storytelling through cinematic visuals.', hint: 'videography' },
    { title: 'Editing & Retouching', icon: MonitorPlay, desc: 'Professional post-production to ensure every image and frame looks its absolute best.', hint: 'video editing' },
    { title: 'Brand Campaigns', icon: Clapperboard, desc: 'Comprehensive creative direction and visual production for marketing campaigns.', hint: 'marketing' },
    { title: 'Social Content', icon: Users, desc: 'Short-form, engaging video content optimized for TikTok, Reels, and YouTube.', hint: 'social media' },
  ];

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <Image 
          src={PlaceHolderImages.find(i => i.id === 'studios-hero')?.imageUrl || ''}
          alt="Dezy Studios Hero"
          fill
          className="object-cover"
          priority
          data-ai-hint="photography studio"
        />
        <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-white text-center w-full">
          <span className="text-accent font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Division: Visual Media & Production</span>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-6">Dezy Studios</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Capturing the essence of your story through high-end photography and cinematic video production.
          </p>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="font-headline text-4xl font-bold mb-6">World-Class Visuals</h2>
              <p className="text-lg text-muted-foreground mb-8">
                At Dezy Studios, we don't just point and shoot. We curate moods, direct emotions, and craft visual narratives that resonate. Whether you need professional portraits or a full-scale commercial production, our team brings technical mastery and creative vision.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border">
                  <p className="text-3xl font-bold text-accent mb-1">500+</p>
                  <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">Sessions Booked</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border">
                  <p className="text-3xl font-bold text-accent mb-1">10k+</p>
                  <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">Images Delivered</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src={PlaceHolderImages.find(i => i.id === 'photo-portfolio-1')?.imageUrl || ''}
                alt="Studio Work"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <h3 className="font-headline text-3xl font-bold mb-12 text-center">Studio Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={service.title} className="group bg-white p-10 rounded-3xl shadow-sm border border-border/50 hover:shadow-xl transition-all">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                  <service.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                <p className="text-muted-foreground mb-6">
                  {service.desc}
                </p>
                <div className="relative aspect-video rounded-xl overflow-hidden bg-secondary">
                   <Image 
                    src={`https://picsum.photos/seed/${idx + 50}/600/400`}
                    alt={service.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    data-ai-hint={service.hint}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book Now */}
      <section className="py-24 bg-white border-t">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8">Ready for your close-up?</h2>
          <p className="text-muted-foreground mb-10 text-lg">
            We are currently booking sessions for next month. Secure your date now.
          </p>
          <Button size="lg" asChild className="bg-primary hover:bg-accent text-white rounded-full px-10 h-14">
            <Link href="/contact">Book A Session</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
