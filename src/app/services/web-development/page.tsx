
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
  Search,
  MessageCircle,
  Handshake,
  Sparkles,
  Cpu,
  Globe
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
      img: "/websites/Burger_Delight.png",
      features: ["Custom Design", "Interactive Menu", "Reservation System"]
    },
    {
      title: "Lens View 📸",
      desc: "An elegant, minimalist photography portfolio for professional visual storytellers",
      link: "https://lens-view-4l8e.vercel.app",
      img: "/websites/Lens_View.png",
      features: ["Minimalist Design", "Gallery Optimization", "Client Proofing"]
    },
    {
      title: "CyberLounge 🎮",
      desc: "A futuristic, neon-inspired gaming lounge platform for immersive community engagement",
      link: "https://cyberlounge-five.vercel.app",
      img: "/websites/Cyber_Lounge.png",
      features: ["Neon Aesthetics", "Event Booking", "Member Portal"]
    },
    {
      title: "Luminea Cosmetics 💄",
      desc: "A luxury skincare and cosmetics e-commerce experience with elegant pastel aesthetics",
      link: "https://luminea.vercel.app",
      img: "/websites/Luminea_Cosmetics.png",
      features: ["E-commerce", "Product Catalog", "Checkout Flow"]
    }
  ];

  const steps = [
    { num: "01", title: "Discovery & Planning", desc: "We start by understanding your goals, brand, and audience. Together with Dezy's creative vision, we outline scope and design direction.", icon: Search, time: "1-2 weeks" },
    { num: "02", title: "Design & Prototyping", desc: "Ryan creates high-fidelity prototypes that align with your brand identity. We refine the UX until it's perfect.", icon: Layers, time: "2-3 weeks" },
    { num: "03", title: "Development & Testing", desc: "Clean code meets creative design. We build your site with performance and accessibility in mind.", icon: Code2, time: "3-6 weeks" },
    { num: "04", title: "Launch & Support", desc: "Your site goes live on fast, reliable hosting. We provide training and ongoing support for success.", icon: Rocket, time: "Ongoing" }
  ];

  const uvps = [
    {
      title: "Unified Creative Vision",
      desc: "Most businesses need separate vendors for design, photography, and web development. With Dezy Enterprise, your brand identity, visual content, and digital platform all come from one cohesive creative ecosystem.",
      icon: Sparkles
    },
    {
      title: "Design-First Development",
      desc: "Unlike typical dev agencies that bolt design onto code, our websites are built by someone deeply embedded in the creative process—ensuring your digital presence feels as intentional as every other brand touchpoint.",
      icon: Layers
    },
    {
      title: "Modern Tech Stack",
      desc: "Built with Next.js 15, React, and Tailwind CSS—the same technologies powering the world's fastest and most scalable websites.",
      icon: Cpu
    },
    {
      title: "Local + International",
      desc: "Based in Coventry but serving clients globally. Your timezone, your language, your needs—we provide high-performance digital solutions worldwide.",
      icon: Globe
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[60vh] lg:h-[80vh] flex items-center justify-center overflow-hidden border-b border-white/5 py-20 lg:py-0">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 text-center">
          <span className="text-[#06A77D] font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-6 block">DEZY STUDIOS × NGWASIRI RYAN</span>
          <h1 className="font-headline text-5xl sm:text-7xl md:text-9xl font-bold mb-8 text-white tracking-tighter leading-[0.9]">
            WEB <span className="text-gradient-studios italic">DEVELOPMENT</span>
          </h1>
          <div className="flex items-center justify-center gap-3 mb-10 md:mb-12">
            <Handshake className="w-5 h-5 text-[#06A77D]" />
            <p className="text-lg md:text-2xl text-white/40 max-w-2xl font-medium">
              In partnership with <span className="text-white">Ngwasiri Ryan</span>
            </p>
          </div>
          <p className="text-lg md:text-xl text-white/30 max-w-2xl mx-auto leading-relaxed font-medium mb-10 md:mb-12 px-4">
            Digital experiences that bring your visual identity to life online. Fast, beautiful, and reliable.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 px-4">
            <Button size="lg" asChild className="w-full sm:w-auto bg-[#06A77D] hover:bg-[#06A77D]/90 text-white rounded-2xl px-12 h-14 md:h-16 font-bold text-lg shadow-2xl shadow-[#06A77D]/20 transition-all hover:scale-105">
              <Link href="/portfolio">VIEW PORTFOLIO</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto border-white/10 text-white hover:bg-white/5 h-14 md:h-16 rounded-2xl px-12 font-bold text-lg backdrop-blur-sm transition-all hover:scale-105">
              <Link href="/contact">START A PROJECT</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partnership Intro */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-24 items-center">
            <div className="bg-card p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border border-white/5 relative overflow-hidden group w-full max-w-xl mx-auto lg:max-w-none">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#06A77D]/5 blur-3xl rounded-full" />
              <div className="relative z-10 text-center sm:text-left">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-tr from-[#06A77D] to-[#00D9FF] flex items-center justify-center text-white font-bold text-2xl md:text-3xl mb-8 md:mb-10 border-4 border-white/10 shadow-2xl mx-auto sm:mx-0">
                  NR
                </div>
                <h2 className="font-headline text-2xl md:text-3xl font-bold text-white mb-2">Ngwasiri Ryan</h2>
                <p className="text-[#06A77D] font-bold text-xs md:text-sm uppercase tracking-widest mb-6 md:mb-8">Lead Developer & Digital Architect</p>
                <p className="text-white/40 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
                  Commissioned to build Dezy Enterprise's digital presence, Ryan brings technical excellence and creative problem-solving to every project. Specializing in high-performance web experiences that align with our artistic standards.
                </p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 md:gap-3">
                  {["Next.js 15", "React", "Tailwind", "TypeScript", "Vercel"].map(t => (
                    <span key={t} className="px-3 py-1.5 md:px-4 md:py-2 rounded-xl bg-white/5 border border-white/10 text-white/60 text-[10px] md:text-xs font-bold">{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-center lg:text-left">
              <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 md:mb-10">Creative Vision <br/><span className="text-[#06A77D]">Meets Technical Mastery</span></h2>
              <div className="space-y-6 md:space-y-8 text-white/40 text-lg md:text-xl leading-relaxed font-medium">
                <p>
                  At Dezy Enterprise, we believe the best digital experiences happen when design and development work in harmony. Our partnership with lead developer Ngwasiri Ryan represents this philosophy.
                </p>
                <p>
                  Every website we build starts with the same attention to detail that defines our photography and design work. The result? Digital extensions of our creative services that don't just look beautiful—they perform flawlessly.
                </p>
                <div className="border-l-4 border-[#06A77D] pl-6 md:pl-8 py-4 italic text-[#06A77D]/80 text-base md:text-lg">
                  "Ryan is the digital architect who translates our artistic vision into seamless virtual experiences."
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UVP Section */}
      <section className="py-20 md:py-32 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
            {uvps.map((uvp) => (
              <div key={uvp.title} className="bg-card/50 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-white/5 hover:border-[#06A77D]/20 transition-all">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#06A77D]/10 flex items-center justify-center text-[#06A77D] mb-6 md:mb-8">
                  <uvp.icon className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h4 className="text-lg md:text-xl font-bold text-white mb-3 md:mb-4">{uvp.title}</h4>
                <p className="text-white/30 text-xs md:text-sm leading-relaxed">{uvp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-32 bg-card border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <header className="text-center mb-16 md:mb-24">
            <span className="text-[#06A77D] font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase text-[9px] md:text-[10px] mb-6 block">Capabilities</span>
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Digital Offerings</h2>
          </header>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {services.map((s) => (
              <div key={s.title} className="bg-background p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-white/5 hover:border-[#06A77D]/30 transition-all duration-500 group">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-[#06A77D]/10 flex items-center justify-center text-[#06A77D] mb-6 md:mb-8 group-hover:bg-[#06A77D] group-hover:text-white transition-all">
                  <s.icon className="w-7 h-7 md:w-8 md:h-8" />
                </div>
                <h4 className="text-lg md:text-xl font-bold text-white mb-4 md:mb-6">{s.title}</h4>
                <p className="text-white/30 text-xs md:text-sm leading-relaxed mb-8 md:mb-10">{s.desc}</p>
                <ul className="space-y-3">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-white/60 text-[10px] md:text-xs font-medium">
                      <Check className="w-3 h-3 md:w-4 md:h-4 text-[#06A77D] shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <header className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-8 mb-16 md:mb-24 text-center sm:text-left">
            <div>
              <span className="text-[#06A77D] font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase text-[9px] md:text-[10px] mb-6 block">Case Studies</span>
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-white">Proven Portfolio</h2>
            </div>
            <Button variant="link" asChild className="text-[#06A77D] p-0 font-bold h-auto hover:no-underline group text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em]">
              <Link href="/portfolio" className="flex items-center gap-3">ALL WEB PROJECTS <ArrowRight className="w-3 h-3 md:w-4 md:h-4 transition-transform group-hover:translate-x-2" /></Link>
            </Button>
          </header>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {projects.map((p, idx) => (
              <div key={p.title} className="group bg-card rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-white/5 flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  <Image 
                    src={p.img}
                    alt={p.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <Button asChild className="bg-[#06A77D] text-white rounded-xl font-bold px-6 md:px-8 h-11 md:h-12 transition-all hover:scale-105 hover:bg-[#06A77D]/90 text-sm md:text-base">
                      <a href={p.link} target="_blank" rel="noopener noreferrer">VIEW LIVE SITE <ExternalLink className="ml-2 w-3 h-3 md:w-4 md:h-4" /></a>
                    </Button>
                  </div>
                </div>
                <div className="p-8 md:p-12 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-headline font-bold text-white mb-4 md:mb-6">{p.title}</h3>
                    <p className="text-white/40 text-base md:text-lg leading-relaxed mb-8 md:mb-10">{p.desc}</p>
                    <div className="flex flex-wrap gap-2 md:gap-3 mb-8 md:mb-10">
                      {p.features.map(f => (
                        <span key={f} className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-[#06A77D] bg-[#06A77D]/5 px-2.5 py-1 md:px-3 md:py-1.5 rounded-lg border border-[#06A77D]/10">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/5 pt-6 md:pt-8 gap-4">
                    <span className="text-[8px] md:text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] md:tracking-[0.3em]">Built by Ngwasiri Ryan</span>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-[#06A77D] font-bold text-[9px] md:text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 group/link">
                      VISIT SITE <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 md:py-32 bg-[#050505]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <header className="mb-12 md:mb-20">
            <span className="text-[#06A77D] font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase text-[9px] md:text-[10px] mb-6 block">The Stack</span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mb-6">Built With Modern Technology</h2>
            <p className="text-white/30 text-sm md:text-base max-w-2xl mx-auto px-4">Every project leverages cutting-edge frameworks to ensure performance, scalability, and the same attention to detail we bring to every design.</p>
          </header>
          <div className="flex flex-wrap justify-center gap-6 md:gap-16">
            {["Next.js 15", "React", "TypeScript", "Tailwind CSS", "Vercel", "ShadCN UI"].map((tech) => (
              <div key={tech} className="group">
                <p className="text-xl sm:text-2xl md:text-4xl font-headline font-bold text-white/10 group-hover:text-[#06A77D] transition-colors duration-500 cursor-default uppercase tracking-tighter">
                  {tech}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#06A77D] to-[#00D9FF] opacity-10" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-8 md:mb-10 tracking-tight leading-none">Ready to build the <br/><span className="text-[#06A77D] italic font-light">remarkable?</span></h2>
          <p className="text-white/40 mb-12 md:mb-16 text-lg md:text-xl leading-relaxed font-medium">
            Let's discuss your project and bring your digital vision to life with unified creative vision and technical mastery.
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
        </div>
      </section>
    </div>
  );
}
