
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Code2, 
  Monitor, 
  Smartphone, 
  Zap, 
  ShoppingCart, 
  Check, 
  ArrowRight, 
  ExternalLink,
  Clock,
  Layers,
  Rocket,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function WebDevelopmentPage() {
  const services = [
    {
      title: "Custom Websites",
      icon: Monitor,
      desc: "Bespoke digital experiences tailored to your brand identity. From elegant portfolios to corporate sites, we build with purpose and precision.",
      features: ["Unique design systems", "Brand-aligned aesthetics", "SEO optimized", "Mobile-first approach"]
    },
    {
      title: "E-commerce Solutions",
      icon: ShoppingCart,
      desc: "High-converting online stores that marry beautiful design with seamless functionality. Built for growth and optimized for sales.",
      features: ["Secure payment integration", "Inventory management", "Customer dashboards", "Analytics integration"]
    },
    {
      title: "Performance Optimization",
      icon: Zap,
      desc: "Lightning-fast load times and smooth interactions. We obsess over every millisecond to ensure your site performs as beautifully as it looks.",
      features: ["Core Web Vitals optimization", "Image compression", "Code splitting", "CDN integration"]
    },
    {
      title: "Responsive Design",
      icon: Smartphone,
      desc: "Flawless experiences across all devices. Your site adapts perfectly whether viewed on phone, tablet, desktop, or ultrawide display.",
      features: ["Mobile-first development", "Touch-optimized", "Cross-browser tested", "Accessibility compliant"]
    }
  ];

  const projects = [
    {
      title: "Burger Delight 🍔",
      desc: "A premium, high-end burger restaurant website with immersive visuals and interactive menu experience",
      link: "https://burger-site-taupe.vercel.app",
      features: ["Custom Design", "Interactive Menu", "Reservation System"]
    },
    {
      title: "Lens View 📸",
      desc: "An elegant, minimalist photography portfolio for professional visual storytellers",
      link: "https://lens-view-4l8e.vercel.app",
      features: ["Minimalist Design", "Gallery Optimization", "Client Proofing"]
    },
    {
      title: "CyberLounge 🎮",
      desc: "A futuristic, neon-inspired gaming lounge platform for immersive community engagement",
      link: "https://cyberlounge-five.vercel.app",
      features: ["Neon Aesthetics", "Event Booking", "Member Portal"]
    },
    {
      title: "Luminea Cosmetics 💄",
      desc: "A luxury skincare and cosmetics e-commerce experience with elegant pastel aesthetics",
      link: "https://luminea.vercel.app",
      features: ["E-commerce", "Product Catalog", "Checkout Flow"]
    }
  ];

  const steps = [
    { num: "01", title: "Discovery & Planning", desc: "We start by understanding your goals, brand, and audience. Together with Dezy's creative vision, we outline scope and design direction.", icon: Search, time: "1-2 weeks" },
    { num: "02", title: "Design & Prototyping", desc: "Ryan creates high-fidelity prototypes that align with your brand identity. We refine the UX until it's perfect.", icon: Layers, time: "2-3 weeks" },
    { num: "03", title: "Development & Testing", desc: "Clean code meets creative design. We build your site with performance and accessibility in mind.", icon: Code2, time: "3-6 weeks" },
    { num: "04", title: "Launch & Support", desc: "Your site goes live on fast, reliable hosting. We provide training and ongoing support for success.", icon: Rocket, time: "Ongoing" }
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0 opacity-5">
          <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 text-center">
          <span className="text-[#06A77D] font-bold tracking-[0.5em] uppercase text-[10px] mb-6 block">DEZY STUDIOS × NGWASIRI RYAN</span>
          <h1 className="font-headline text-6xl md:text-8xl font-bold mb-8 text-white tracking-tighter leading-[0.9]">
            WEB <span className="text-[#06A77D] italic">DEVELOPMENT</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/40 max-w-2xl mx-auto leading-relaxed font-medium mb-12">
            Digital experiences that elevate your brand. Translating creative vision into high-performance web realities.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" asChild className="bg-[#06A77D] hover:bg-[#06A77D]/90 text-white rounded-2xl px-12 h-16 font-bold text-lg shadow-2xl shadow-[#06A77D]/20">
              <Link href="/portfolio?filter=Web">VIEW PORTFOLIO</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white/10 text-white hover:bg-white/5 h-16 rounded-2xl px-12 font-bold text-lg backdrop-blur-sm">
              <Link href="/contact">START A PROJECT</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partnership Intro */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="bg-card p-12 rounded-[3rem] border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#06A77D]/5 blur-3xl rounded-full" />
              <div className="relative z-10">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#06A77D] to-[#00D9FF] flex items-center justify-center text-white font-bold text-3xl mb-10 border-4 border-white/10 shadow-2xl">
                  NR
                </div>
                <h2 className="font-headline text-3xl font-bold text-white mb-2">Ngwasiri Ryan</h2>
                <p className="text-[#06A77D] font-bold text-sm uppercase tracking-widest mb-8">Lead Developer & Digital Architect</p>
                <p className="text-white/40 text-lg leading-relaxed mb-10">
                  Commissioned to build Dezy Enterprise's digital presence, Ryan brings technical excellence and creative problem-solving to every project. Specializing in Next.js and high-performance web experiences.
                </p>
                <div className="flex flex-wrap gap-3">
                  {["Next.js 15", "React", "Tailwind", "TypeScript"].map(t => (
                    <span key={t} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs font-bold">{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-headline text-5xl font-bold text-white mb-10">Creative Meets Code</h2>
              <div className="space-y-8 text-white/40 text-xl leading-relaxed font-medium">
                <p>
                  At Dezy Enterprise, we believe the best digital experiences happen when design and development work in harmony. Our partnership with lead developer Ngwasiri Ryan represents this philosophy.
                </p>
                <p>
                  Every website we build starts with the same attention to detail that defines our photography and design work. The result? Digital experiences that don't just look beautiful—they perform flawlessly.
                </p>
                <div className="border-l-4 border-[#06A77D] pl-8 py-4 italic text-[#06A77D]/80">
                  "Ryan is the digital architect who translates our artistic vision into seamless virtual experiences."
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-32 bg-card border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <header className="text-center mb-24">
            <span className="text-[#06A77D] font-bold tracking-[0.4em] uppercase text-[10px] mb-6 block">Capabilities</span>
            <h2 className="font-headline text-5xl font-bold text-white">Digital Offerings</h2>
          </header>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s) => (
              <div key={s.title} className="bg-background p-10 rounded-[2.5rem] border border-white/5 hover:border-[#06A77D]/30 transition-all duration-500 group">
                <div className="w-16 h-16 rounded-2xl bg-[#06A77D]/10 flex items-center justify-center text-[#06A77D] mb-8 group-hover:bg-[#06A77D] group-hover:text-white transition-all">
                  <s.icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white mb-6">{s.title}</h4>
                <p className="text-white/30 text-sm leading-relaxed mb-10">{s.desc}</p>
                <ul className="space-y-3">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-white/60 text-xs font-medium">
                      <Check className="w-4 h-4 text-[#06A77D]" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <header className="flex items-end justify-between mb-24">
            <div>
              <span className="text-[#06A77D] font-bold tracking-[0.4em] uppercase text-[10px] mb-6 block">Case Studies</span>
              <h2 className="font-headline text-5xl font-bold text-white">Featured Projects</h2>
            </div>
            <Button variant="link" asChild className="text-[#06A77D] p-0 font-bold h-auto hover:no-underline group text-[10px] uppercase tracking-[0.4em]">
              <Link href="/portfolio?filter=Web" className="flex items-center gap-3">ALL WEB PROJECTS <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" /></Link>
            </Button>
          </header>
          <div className="grid md:grid-cols-2 gap-12">
            {projects.map((p, idx) => (
              <div key={p.title} className="group bg-card rounded-[3.5rem] overflow-hidden border border-white/5 flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  <Image 
                    src={`https://picsum.photos/seed/web-${idx}/1200/800`}
                    alt={p.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button asChild className="bg-white text-black rounded-xl font-bold px-8 h-12">
                      <a href={p.link} target="_blank" rel="noopener noreferrer">VIEW LIVE SITE <ExternalLink className="ml-2 w-4 h-4" /></a>
                    </Button>
                  </div>
                </div>
                <div className="p-12 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-3xl font-headline font-bold text-white mb-6">{p.title}</h3>
                    <p className="text-white/40 text-lg leading-relaxed mb-10">{p.desc}</p>
                    <div className="flex flex-wrap gap-3 mb-10">
                      {p.features.map(f => (
                        <span key={f} className="text-[10px] font-bold uppercase tracking-widest text-[#06A77D] bg-[#06A77D]/5 px-3 py-1.5 rounded-lg border border-[#06A77D]/10">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/5 pt-8">
                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">Built: 2024</span>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-[#06A77D] font-bold text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 group/link">
                      VISIT SITE <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-32 bg-[#0A0A0A] relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <header className="text-center mb-32">
            <span className="text-[#06A77D] font-bold tracking-[0.4em] uppercase text-[10px] mb-6 block">Collaboration</span>
            <h2 className="font-headline text-5xl font-bold text-white">How We Build</h2>
          </header>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5 hidden lg:block -translate-y-1/2" />
            {steps.map((s) => (
              <div key={s.num} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#06A77D] to-[#00D9FF] flex items-center justify-center text-white text-2xl font-bold border-4 border-background shadow-2xl mb-10 group-hover:scale-110 transition-transform">
                  {s.num}
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{s.title}</h4>
                <p className="text-white/30 text-sm leading-relaxed mb-6 px-4">{s.desc}</p>
                <div className="flex items-center gap-2 text-[#06A77D] text-[10px] font-bold uppercase tracking-widest">
                  <Clock className="w-3 h-3" /> {s.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#06A77D] to-[#00D9FF] opacity-10" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-headline text-5xl md:text-7xl font-bold text-white mb-10 tracking-tight leading-none">Ready to build your <br/><span className="italic opacity-50">digital home?</span></h2>
          <p className="text-white/40 mb-16 text-xl leading-relaxed font-medium">
            Let's discuss your project and bring your digital vision to life with technical excellence and creative mastery.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" asChild className="bg-[#06A77D] hover:bg-[#06A77D]/90 text-white rounded-3xl px-14 h-20 text-xl font-bold shadow-2xl shadow-[#06A77D]/20 group">
              <Link href="/contact">START PROJECT <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white/10 text-white hover:bg-white/5 h-20 rounded-3xl px-12 font-bold text-xl backdrop-blur-sm transition-all hover:scale-105">
              <a href="https://wa.link/o0x965" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-3 w-6 h-6 text-[#25D366]" /> WHATSAPP
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
