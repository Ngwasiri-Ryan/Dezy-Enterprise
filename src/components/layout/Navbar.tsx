
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Sparkles, Camera, Instagram, Phone, MessageCircle, Code2 } from 'lucide-react';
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
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Handle ESC key to close
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') setIsOpen(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    } else {
      window.removeEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleKeyDown]);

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
    <>
      <nav className={cn(
        "fixed top-0 left-0 w-full z-[100] transition-all duration-500",
        scrolled ? "bg-background/95 backdrop-blur-xl py-4 border-b border-white/5" : "bg-transparent py-6 md:py-8"
      )}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link href="/" className="group flex items-center transition-opacity hover:opacity-80">
            <Image
              src="/logo/logo.png"
              alt="Dezy Enterprise"
              width={160}
              height={40}
              className="h-20 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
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
            className="md:hidden p-2 text-white transition-transform active:scale-90"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
            aria-label="Open menu"
          >
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Rendered in Portal */}
      {mounted && createPortal(
        <>
          {/* Backdrop */}
          <div 
            className={cn(
              "fixed inset-0 z-[9998] bg-black/80 backdrop-blur-md transition-opacity duration-300 md:hidden",
              isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}
            onClick={() => setIsOpen(false)}
          />
          
          {/* Centered Overlay Menu */}
          <div 
            className={cn(
              "md:hidden fixed left-1/2 -translate-x-1/2 z-[9999] bg-[#050505] border border-white/10 shadow-2xl flex flex-col items-center justify-center transition-all duration-300 ease-in-out pointer-events-none opacity-0 scale-95",
              isOpen && "pointer-events-auto opacity-100 scale-100"
            )}
            style={{ 
              height: '95dvh', 
              width: 'calc(100% - 2rem)', 
              top: '2.5dvh',
              borderRadius: '2.5rem'
            }}
            role="dialog"
            aria-modal="true"
          >
            {/* Close button in top-right */}
            <button 
              className="absolute top-6 right-6 p-2 text-white transition-transform active:scale-90"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="flex flex-col items-center gap-6 text-center p-6 w-full max-h-full overflow-y-auto">
              {/* Mobile Logo */}
              <Link href="/" onClick={() => setIsOpen(false)} className="mb-2">
                <Image
                  src="/logo/logo.png"
                  alt="Dezy Enterprise"
                  width={140}
                  height={35}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              {/* Primary Links */}
              <div className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "text-xl font-bold tracking-tight transition-colors",
                      pathname === link.href ? "text-accent" : "text-white hover:text-accent"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="h-px bg-white/10 w-24" />

              {/* Division Links */}
              <div className="flex flex-col gap-4 w-full max-w-[240px]">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground">Expertise</span>
                <div className="flex flex-col gap-3">
                  {divisions.map((div) => (
                    <Link 
                      key={div.name} 
                      href={div.href}
                      className="flex items-center gap-3 text-lg font-semibold text-white/60 hover:text-white transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <div className={cn("p-1.5 rounded-lg bg-white/5", div.color)}>
                        <div.icon className="w-4 h-4" />
                      </div>
                      <span className="truncate">{div.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="h-px bg-white/10 w-24" />
              
              {/* CTA & Socials */}
              <div className="flex flex-col gap-6 items-center w-full">
                <div className="flex items-center gap-8">
                   {socialIcons.map((item, idx) => (
                     <a 
                      key={idx} 
                      href={item.href} 
                      target={item.href.startsWith('http') ? "_blank" : undefined} 
                      rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined} 
                      className={cn("transition-transform active:scale-90 scale-125", item.color)}
                      aria-label={item.label}
                     >
                       <item.icon className="w-6 h-6" />
                     </a>
                   ))}
                </div>
                <Button asChild className="h-14 w-full max-w-[240px] rounded-2xl bg-white text-black font-bold text-lg px-8 shadow-xl">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>START A PROJECT</Link>
                </Button>
              </div>
            </div>
          </div>
        </>,
        document.body
      )}
    </>
  );
};

export default Navbar;
