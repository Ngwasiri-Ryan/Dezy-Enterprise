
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
    { name: 'Dezy Arts', href: '/arts', icon: Sparkles, desc: 'Design & Print' },
    { name: 'Dezy Studios', href: '/studios', icon: Camera, desc: 'Photography & Video' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12",
      scrolled ? "bg-background/80 backdrop-blur-md py-3 shadow-sm border-b" : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg group-hover:bg-accent transition-colors">
            <span className="text-white font-headline text-xl font-bold italic">D</span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-xl leading-none tracking-tight">DEZY</span>
            <span className="text-[10px] tracking-[0.2em] font-medium text-muted-foreground">ENTERPRISE</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 font-medium hover:text-accent transition-colors outline-none">
              Services <ChevronDown className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56 p-2">
              {divisions.map((div) => (
                <DropdownMenuItem key={div.name} asChild className="p-3 cursor-pointer">
                  <Link href={div.href} className="flex flex-col">
                    <div className="flex items-center gap-2 font-semibold">
                      <div className="p-1 rounded bg-secondary">
                        <div.icon className="w-4 h-4 text-accent" />
                      </div>
                      {div.name}
                    </div>
                    <span className="text-xs text-muted-foreground ml-7">{div.desc}</span>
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
                "font-medium hover:text-accent transition-colors",
                pathname === link.href ? "text-accent" : "text-foreground"
              )}
            >
              {link.name}
            </Link>
          ))}
          
          <Button asChild className="bg-primary hover:bg-accent transition-all">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Divisions</span>
            {divisions.map((div) => (
              <Link 
                key={div.name} 
                href={div.href}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary"
                onClick={() => setIsOpen(false)}
              >
                <div.icon className="w-5 h-5 text-accent" />
                <div className="flex flex-col">
                  <span className="font-semibold">{div.name}</span>
                  <span className="text-xs text-muted-foreground">{div.desc}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="h-px bg-border w-full" />
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Main</span>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-medium p-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Button asChild className="w-full h-12 text-lg">
            <Link href="/contact" onClick={() => setIsOpen(false)}>Let's Talk</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
