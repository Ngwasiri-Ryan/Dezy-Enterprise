"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Sparkles, Camera } from 'lucide-react';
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

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ];

  const divisions = [
    { name: 'Dezy Arts', href: '/arts', icon: Sparkles, color: 'text-[#FF6B35]', desc: 'Design & Print' },
    { name: 'Dezy Studios', href: '/studios', icon: Camera, color: 'text-[#06A77D]', desc: 'Photography & Video' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      scrolled ? "bg-background/90 backdrop-blur-xl py-4 border-b border-white/5" : "bg-transparent py-8"
    )}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-10 h-10 bg-white flex items-center justify-center rounded-xl transition-transform group-hover:scale-110">
            <span className="text-black font-headline text-xl font-bold italic">D</span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-xl leading-none tracking-tight text-white">DEZY</span>
            <span className="text-[9px] tracking-[0.3em] font-bold text-muted-foreground">ENTERPRISE</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1.5 font-medium text-white/80 hover:text-white transition-colors outline-none text-sm uppercase tracking-widest">
              Services <ChevronDown className="w-3.5 h-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64 p-3 bg-card border-white/10">
              {divisions.map((div) => (
                <DropdownMenuItem key={div.name} asChild className="p-3 cursor-pointer rounded-xl focus:bg-white/5">
                  <Link href={div.href} className="flex flex-col">
                    <div className="flex items-center gap-3 font-semibold text-white">
                      <div className={cn("p-1.5 rounded-lg bg-white/5", div.color)}>
                        <div.icon className="w-4 h-4" />
                      </div>
                      {div.name}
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
                "text-sm font-medium uppercase tracking-widest transition-all relative after:absolute after:bottom-[-4px] after:left-1/2 after:w-0 after:h-[1px] after:bg-accent after:transition-all after:duration-300 hover:after:left-0 hover:after:w-full",
                pathname === link.href ? "text-accent after:w-full after:left-0" : "text-white/60 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
          
          <Button asChild className="rounded-xl h-12 px-8 bg-white text-black hover:bg-white/90 font-bold transition-all hover:scale-105">
            <Link href="/contact">LET'S TALK</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[80px] bg-background border-t border-white/5 p-8 flex flex-col gap-8 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex flex-col gap-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Divisions</span>
            {divisions.map((div) => (
              <Link 
                key={div.name} 
                href={div.href}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10"
                onClick={() => setIsOpen(false)}
              >
                <div.icon className={cn("w-6 h-6", div.color)} />
                <div className="flex flex-col">
                  <span className="font-bold text-lg text-white">{div.name}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest">{div.desc}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="h-px bg-white/5 w-full" />
          <div className="flex flex-col gap-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Explore</span>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-2xl font-bold text-white hover:text-accent"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Button asChild className="mt-auto w-full h-16 text-lg rounded-2xl bg-accent hover:bg-accent/90">
            <Link href="/contact" onClick={() => setIsOpen(false)}>Start a Project</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;