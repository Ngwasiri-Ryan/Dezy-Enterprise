
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Camera, Layers, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredWorks = [
    { id: 1, title: 'Modern Branding', category: 'Design', img: PlaceHolderImages.find(i => i.id === 'design-portfolio-1') },
    { id: 2, title: 'Screen Print Series', category: 'Print', img: PlaceHolderImages.find(i => i.id === 'print-portfolio-1') },
    { id: 3, title: 'Lifestyle Session', category: 'Photography', img: PlaceHolderImages.find(i => i.id === 'photo-portfolio-1') },
    { id: 4, title: 'Studio Showcase', category: 'Video', img: PlaceHolderImages.find(i => i.id === 'video-portfolio-1') },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-primary">
        <div className="absolute inset-0 z-0">
          <Image
            src={PlaceHolderImages.find(i => i.id === 'hero-bg')?.imageUrl || ''}
            alt="Hero Background"
            fill
            className="object-cover opacity-20"
            priority
            data-ai-hint="abstract creative"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-transparent to-primary/80" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <span className="inline-block py-1 px-4 rounded-full bg-accent/20 border border-accent/30 text-accent font-medium mb-6 animate-fade-in opacity-0 [animation-fill-mode:forwards]">
            Creative Powerhouse in Derby, UK
          </span>
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-8 leading-tight animate-slide-up opacity-0 [animation-fill-mode:forwards] [animation-delay:200ms]">
            Creative <span className="text-accent italic">Design</span> & Visual Production
          </h1>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto animate-slide-up opacity-0 [animation-fill-mode:forwards] [animation-delay:400ms]">
            From high-end graphic design and custom prints to professional photography and video production. One agency, two specialized divisions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-slide-up opacity-0 [animation-fill-mode:forwards] [animation-delay:600ms]">
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-white min-w-[200px] h-14 rounded-full">
              <Link href="/portfolio">View Our Work <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white/20 text-white hover:bg-white/10 min-w-[200px] h-14 rounded-full">
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Division Split Showcase */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-bold mb-4">Two Specialized Divisions</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We separate our expertise to give your brand the specialized attention it deserves.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Dezy Arts */}
            <Link href="/arts" className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl transition-transform hover:-translate-y-2 duration-500">
              <Image 
                src={PlaceHolderImages.find(i => i.id === 'arts-hero')?.imageUrl || ''} 
                alt="Dezy Arts" 
                fill 
                className="object-cover transition-transform group-hover:scale-110 duration-700"
                data-ai-hint="print studio"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-6">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                <h3 className="font-headline text-3xl font-bold text-white mb-3">Dezy Arts</h3>
                <p className="text-white/70 mb-6">Graphic Design, Screen Printing, Custom Merchandise & Resin Art.</p>
                <div className="flex items-center text-accent font-bold group-hover:gap-4 transition-all">
                  Explore Arts <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </div>
            </Link>

            {/* Dezy Studios */}
            <Link href="/studios" className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl transition-transform hover:-translate-y-2 duration-500">
              <Image 
                src={PlaceHolderImages.find(i => i.id === 'studios-hero')?.imageUrl || ''} 
                alt="Dezy Studios" 
                fill 
                className="object-cover transition-transform group-hover:scale-110 duration-700"
                data-ai-hint="photography studio"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-6">
                  <Camera className="text-white w-6 h-6" />
                </div>
                <h3 className="font-headline text-3xl font-bold text-white mb-3">Dezy Studios</h3>
                <p className="text-white/70 mb-6">Photography, Videography & Creative Media Campaigns.</p>
                <div className="flex items-center text-accent font-bold group-hover:gap-4 transition-all">
                  Explore Studios <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="font-headline text-4xl font-bold mb-4">Crafted with Excellence</h2>
              <p className="text-muted-foreground max-w-lg">
                A glimpse into our recent collaborations and creative experiments.
              </p>
            </div>
            <Button variant="link" asChild className="text-accent p-0 font-bold h-auto hover:no-underline flex items-center gap-2 group">
              <Link href="/portfolio">View All Projects <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredWorks.map((work) => (
              <div key={work.id} className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary">
                <Image
                  src={work.img?.imageUrl || ''}
                  alt={work.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-accent text-xs font-bold uppercase tracking-widest mb-1">{work.category}</span>
                  <h4 className="text-white font-bold text-xl">{work.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values / About Minimal */}
      <section className="py-24 bg-background border-t">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden">
            <Image 
              src={PlaceHolderImages.find(i => i.id === 'behind-scenes')?.imageUrl || ''}
              alt="Creative Team"
              fill
              className="object-cover"
              data-ai-hint="creative team"
            />
          </div>
          <div>
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Our Philosophy</span>
            <h2 className="font-headline text-4xl font-bold mb-8">Creative Solutions That Drive Visual Impact</h2>
            <div className="space-y-6">
              {[
                { title: 'Creativity', icon: Sparkles, desc: 'Breaking boundaries with innovative ideas and fresh perspectives.' },
                { title: 'Craftsmanship', icon: Layers, desc: 'Meticulous attention to detail in every print, stitch, and pixel.' },
                { title: 'Impact', icon: CheckCircle, desc: 'Visual production designed to tell a story and move your audience.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-5">
                  <div className="w-12 h-12 rounded-xl bg-white border flex items-center justify-center shrink-0 shadow-sm">
                    <item.icon className="text-accent w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild className="mt-10 rounded-full h-12 px-8 bg-primary hover:bg-accent transition-all">
              <Link href="/about">Read Our Story</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-primary rounded-[3rem] overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 blur-[100px] pointer-events-none" />
          <div className="relative z-10 p-12 md:p-24 text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-white mb-8">Ready to bring your vision to life?</h2>
            <p className="text-white/60 text-lg mb-12 max-w-xl mx-auto">
              Whether it's a new brand identity, a photography session, or custom merchandise, we're here to help.
            </p>
            <Button size="lg" asChild className="bg-accent hover:bg-white hover:text-primary text-white h-14 rounded-full px-10 transition-all font-bold">
              <Link href="/contact">Let's Create Together</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
