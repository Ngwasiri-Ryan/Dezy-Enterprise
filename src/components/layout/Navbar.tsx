
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Sparkles, Camera, Instagram, Phone, MessageCircle, Code2, Facebook } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change and handle body scroll
  useEffect(() => {
    setIsOpen(false);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [pathname, isOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ];

  const divisions = [
    { name: 'Dezy Arts', href: '/arts', icon: Sparkles, color: 'text-[#FF6B35]', desc: 'Design & Print' },
    { name: 'Dezy Studios', href: '/studios', icon: Camera, color: 'text-[#06A77D]', desc: 'Visual Media' },
    { name: 'Web Development', href: '/services/web-development', icon: Code2, color: 'text-[#06A77D]', desc: 'Digital Solutions', isPartner: true },
  ];

  const socialIcons = [
    { icon: MessageCircle, href: "https://wa.link/o0x965", color: "hover:text-[#25D366]", label: "WhatsApp" },
    { icon: Instagram, href: "https://instagram.com/dezyarts", color: "hover:text-[#E1306C]", label: "Instagram" },
    { icon: Phone, href: "tel:+447857369910", color: "hover:text-accent", label: "Call Us" },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
      scrolled || isOpen ? "bg-background/95 backdrop-blur-xl py-4 border-b border-white/5" : "bg-transparent py-6 md:py-8"
    )}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between relative z-[110]">
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-9 h-9 md:w-10 md:h-10 bg-white flex items-center justify-center rounded-xl transition-transform group-hover:scale-110">
            <span className="text-black font-headline text-lg md:text-xl font-bold italic">D</span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-lg md:text-xl leading-none tracking-tight text-white">DEZY</span>
            <span className="text-[8px] md:text-[9px] tracking-[0.3em] font-bold text-muted-foreground uppercase">Enterprise</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1.5 font-medium text-white/80 hover:text-white transition-colors outline-none text-[10px] uppercase tracking-[0.2em]">
                Services <ChevronDown className="w-3.5 h-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72 p-3 bg-card border-white/10">
                {divisions.map((div) => (
                  <DropdownMenuItem key={div.name} asChild className="p-3 cursor-pointer rounded-xl focus:bg-white/5">
                    <Link href={div.href} className="flex flex-col">
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3 font-semibold text-white">
                          <div className={cn("p-1.5 rounded-lg bg-white/5", div.color)}>
                            <div.icon className="w-4 h-4" />
                          </div>
                          {div.name}
                        </div>
                        {div.isPartner && (
                          <span className="text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#06A77D]/10 text-[#06A77D] border border-[#06A77D]/20">Partner</span>
                        )}
                      </div>
                      <span className="text-[11px] text-muted-foreground ml-9 uppercase tracking-wider mt-1">{div.desc}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-[10px] font-bold uppercase tracking-[0.2em] transition-all relative after:absolute after:bottom-[-4px] after:left-1/2 after:w-0 after:h-[1px] after:bg-accent after:transition-all after:duration-300 hover:after:left-0 hover:after:w-full",
                  pathname === link.href ? "text-accent after:w-full after:left-0" : "text-white/60 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="h-6 w-px bg-white/10" />

          <div className="flex items-center gap-5">
            {socialIcons.map((item, idx) => (
              <a 
                key={idx} 
                href={item.href} 
                target={item.href.startsWith('http') ? "_blank" : undefined}
                rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                className={cn("text-white/40 transition-all duration-300 hover:scale-110", item.color)}
                title={item.label}
                aria-label={item.label}
              >
                <item.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          
          <Button asChild className="rounded-xl h-11 px-6 bg-white text-black hover:bg-white/90 font-bold transition-all hover:scale-105">
            <Link href="/contact">LET'S TALK</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-white transition-transform active:scale-90 relative z-[120]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-[105] bg-background flex flex-col animate-in fade-in duration-300">
          <div className="flex-1 overflow-y-auto px-8 pt-32 pb-12 flex flex-col gap-10">
            {/* Divisions Section */}
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Divisions</span>
              <div className="grid gap-3">
                {divisions.map((div) => (
                  <Link 
                    key={div.name} 
                    href={div.href}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors"
                  >
                    <div className={cn("w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0", div.color)}>
                      <div.icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-base text-white">{div.name}</span>
                        {div.isPartner && (
                          <span className="text-[8px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#06A77D]/10 text-[#06A77D]">Partner</span>
                        )}
                      </div>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{div.desc}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="h-px bg-white/5 w-full" />

            {/* Main Links */}
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Explore</span>
              <div className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "text-3xl sm:text-4xl font-bold tracking-tighter transition-colors",
                      pathname === link.href ? "text-accent" : "text-white hover:text-accent"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="h-px bg-white/5 w-full" />
            
            {/* Quick Contact */}
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Quick Contact</span>
              <div className="grid gap-3">
                <Button asChild className="h-14 rounded-2xl bg-[#25D366] hover:bg-[#1FAF58] text-white font-bold text-base justify-start px-6 shadow-xl shadow-[#25D366]/10">
                  <a href="https://wa.link/o0x965" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-3 w-5 h-5" /> WhatsApp Us
                  </a>
                </Button>
                <Button variant="outline" asChild className="h-14 rounded-2xl border-white/10 text-white hover:bg-white/5 font-bold text-base justify-start px-6">
                  <a href="tel:+447857369910">
                    <Phone className="mr-3 w-5 h-5" /> Call: +44 7857 369910
                  </a>
                </Button>
              </div>
            </div>

            {/* Social Icons Footer */}
            <div className="flex items-center justify-center gap-8 pt-4 pb-6">
               {[
                 { icon: Instagram, href: "https://instagram.com/dezyarts", color: "text-[#E1306C]" },
                 { icon: Facebook, href: "https://facebook.com/DezyStudios", color: "text-[#1877F2]" },
                 { icon: MessageCircle, href: "https://wa.link/o0x965", color: "text-[#25D366]" }
               ].map((item, idx) => (
                 <a key={idx} href={item.href} target="_blank" rel="noopener noreferrer" className={cn("transition-transform active:scale-90", item.color)}>
                   <item.icon className="w-7 h-7" />
                 </a>
               ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
