
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Target, Heart, Zap, Award, Globe, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
  const values = [
    { title: 'Excellence', icon: Award, desc: 'We never settle for "good enough". Every project is a chance to exceed expectations.' },
    { title: 'Global Roots', icon: Globe, desc: 'From Buea, Cameroon to Derby, UK, we bring a rich cultural perspective to our designs.' },
    { title: 'Passion', icon: Heart, desc: 'We love what we do, and it shows in the energy and care we put into our work.' },
    { title: 'Innovation', icon: Zap, desc: 'Always learning, always evolving, and always looking for the next creative breakthrough.' },
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Journey Section */}
        <section className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
            <h1 className="font-headline text-5xl font-bold mb-8 leading-tight">From Cameroon to the Heart of the UK</h1>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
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
          </div>
          <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl">
             <Image 
              src={PlaceHolderImages.find(i => i.id === 'founder-portrait')?.imageUrl || ''}
              alt="Founder"
              fill
              className="object-cover"
              data-ai-hint="professional portrait"
            />
            <div className="absolute bottom-10 left-10 right-10 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <p className="text-white font-bold text-xl mb-1">Derrick Binda</p>
              <p className="text-white/70 text-sm font-medium uppercase tracking-widest">Founder & Creative Director</p>
            </div>
          </div>
        </section>

        {/* Mission / Vision */}
        <section className="bg-primary text-white rounded-[3rem] p-12 md:p-24 mb-32 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
          <div className="grid md:grid-cols-2 gap-16 relative z-10">
            <div>
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="font-headline text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-white/60 text-lg leading-relaxed">
                To empower brands and individuals with world-class visual identity and production services that inspire, engage, and endure. We strive to be the bridge between creative concepts and tangible reality.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="font-headline text-3xl font-bold mb-6">Our Vision</h2>
              <p className="text-white/60 text-lg leading-relaxed">
                To become a leading name in the global creative industry, recognized for our unique blend of artisanal craftsmanship and digital innovation, while maintaining our core values of integrity and creativity.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">The principles that guide every pixel we push and every product we print.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="p-8 bg-white rounded-3xl border hover:shadow-lg transition-all text-center">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                  <v.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="text-xl font-bold mb-3">{v.title}</h4>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center">
          <h2 className="font-headline text-4xl font-bold mb-8">Let's build something together</h2>
          <Button size="lg" asChild className="rounded-full px-10 h-14 bg-accent hover:bg-accent/90">
            <Link href="/contact">Work With Us</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
