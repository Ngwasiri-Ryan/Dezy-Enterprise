
"use client";

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { cn } from '@/lib/utils';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { 
      name: 'Facebook', 
      href: 'https://facebook.com/DezyStudios', 
      icon: Facebook, 
      color: 'hover:bg-[#1877F2] hover:border-[#1877F2]/30 hover:shadow-[0_0_20px_rgba(24,119,242,0.3)]' 
    },
    { 
      name: 'Instagram', 
      href: 'https://instagram.com/dezyarts', 
      icon: Instagram, 
      color: 'hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:border-transparent hover:shadow-[0_0_20px_rgba(238,42,123,0.3)]' 
    },
    { 
      name: 'Threads', 
      href: 'https://threads.net/@dezyarts', 
      icon: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.443 2.1c2.193 0 3.737.404 4.885 1.272 1.148.868 1.81 2.21 1.81 3.998v4.612c0 1.25-.446 2.302-1.298 3.09-.852.788-2.035 1.218-3.414 1.218-1.558 0-2.812-.514-3.616-1.464-.804-.95-1.222-2.316-1.222-3.954V8.472c0-1.638.418-3.004 1.222-3.954.804-.95 2.058-1.464 3.616-1.464 1.379 0 2.562.43 3.414 1.218.852.788 1.298 1.84 1.298 3.09V12c0 2.946-1.124 5.254-3.238 6.64-2.114 1.386-4.99 1.954-8.24 1.954-3.25 0-6.126-.568-8.24-1.954-2.114-1.386-3.238-3.694-3.238-6.64v-1.6c0-2.946 1.124-5.254 3.238-6.64C4.302 2.426 7.178 1.858 10.428 1.858c.68 0 1.352.025 2.015.074.053-.01.106-.02.16-.032zm-2.015 16.488c2.902 0 5.432-.507 7.222-1.68 1.79-1.173 2.724-3.078 2.724-5.558v-4.612c0-1.424-.51-2.484-1.358-3.126-.848-.642-1.764-.972-3.466-.972-1.272 0-2.226.418-2.822 1.122-.596.704-.91 1.758-.91 3.11v2.4c0 1.352.314 2.406.91 3.11.596.704 1.55 1.122 2.822 1.122 1.07 0 1.922-.32 2.502-.924.58-.604.898-1.456.898-2.438V9.3c0-.982-.318-1.834-.898-2.438-.58-.604-1.432-.924-2.502-.924-1.272 0-2.226.418-2.822 1.122-.596.704-.91 1.758-.91 3.11V12c0 2.48 1.234 4.385 3.024 5.558 1.79 1.173 4.32 1.68 7.222 1.68z"/>
        </svg>
      ), 
      color: 'hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
    },
    { 
      name: 'TikTok', 
      href: 'https://www.tiktok.com/@dezyarts', 
      icon: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.33-.85.51-1.44 1.43-1.58 2.41-.05.35-.06.71-.01 1.07.13.98.81 1.86 1.73 2.22.69.29 1.48.33 2.19.1.91-.25 1.71-1 2.04-1.89.2-.5.25-1.05.25-1.58.01-4.24-.01-8.49.02-12.73z"/>
        </svg>
      ), 
      color: 'hover:bg-black hover:border-white/20 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]' 
    },
    { 
      name: 'WhatsApp', 
      href: 'https://wa.link/o0x965', 
      icon: MessageCircle, 
      color: 'hover:bg-[#25D366] hover:border-[#25D366]/30 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)]' 
    },
  ];

  const contactMethods = [
    { icon: Mail, text: 'info@dezyenterprise.com', href: 'mailto:info@dezyenterprise.com', label: 'Email' },
    { icon: Phone, text: '+44 7857 369910', href: 'tel:+447857369910', label: 'Phone (UK)' },
    { icon: MessageCircle, text: 'WhatsApp', href: 'https://wa.link/o0x965', label: 'Fastest Response', isWhatsApp: true },
    { icon: MapPin, text: 'Derby, United Kingdom', label: 'Location', isStatic: true },
  ];

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 md:pt-32 pb-10 md:pb-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-24">
          {/* Brand Column */}
          <div className="flex flex-col gap-6 md:gap-8">
            <Link href="/" className="group flex items-center gap-3">
              <div className="w-10 h-10 bg-white flex items-center justify-center rounded-xl transition-transform group-hover:scale-110">
                <span className="text-black font-headline text-xl font-bold italic">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-xl leading-none tracking-tight text-white">DEZY</span>
                <span className="text-[9px] tracking-[0.3em] font-bold text-white/40 uppercase">Enterprise</span>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs font-medium">
              A dual-division creative house specializing in artisanal craft and cinematic production. Based in Derby, serving the world.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-headline font-bold text-[10px] uppercase tracking-[0.4em] text-white/20 mb-8 md:mb-10">Expertise</h4>
            <div className="space-y-8 md:space-y-10">
              <div>
                <Link href="/arts" className="text-white font-bold text-sm hover:text-[#FF6B35] transition-colors block mb-2">Dezy Arts (Design & Print)</Link>
                <ul className="space-y-2">
                  {['Graphic Design', 'Screen Printing', 'Custom Merchandise'].map(item => (
                    <li key={item} className="text-white/40 text-xs font-medium">{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <Link href="/studios" className="text-white font-bold text-sm hover:text-[#06A77D] transition-colors block mb-2">Dezy Studios (Media)</Link>
                <ul className="space-y-2">
                  {['Photography', 'Videography', 'Web Development'].map(item => (
                    <li key={item} className="text-white/40 text-xs font-medium">{item === 'Web Development' ? 'Web Dev (Partner)' : item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Exploration Column */}
          <div>
            <h4 className="font-headline font-bold text-[10px] uppercase tracking-[0.4em] text-white/20 mb-8 md:mb-10">Exploration</h4>
            <ul className="flex flex-col gap-4 md:gap-6 mb-10">
              {[
                { name: 'About Our Journey', href: '/about' },
                { name: 'Our Portfolio', href: '/portfolio' },
                { name: 'Work With Us', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/60 hover:text-white text-sm font-medium transition-colors flex items-center group">
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 ml-2 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>

            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-6">Connect</h5>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a 
                  key={social.name} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 transition-all duration-300",
                    social.color
                  )}
                  aria-label={`Follow us on ${social.name}`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-headline font-bold text-[10px] uppercase tracking-[0.4em] text-white/20 mb-8 md:mb-10">Get In Touch</h4>
            <ul className="flex flex-col gap-6 md:gap-8">
              {contactMethods.map((method, idx) => (
                <li key={idx} className="flex gap-4 items-start group">
                  <method.icon className={cn(
                    "w-4 h-4 shrink-0 mt-0.5 transition-colors",
                    method.isWhatsApp ? "text-[#25D366]" : "text-accent"
                  )} />
                  <div className="min-w-0">
                    {method.isStatic ? (
                      <p className="text-white font-bold text-sm truncate">{method.text}</p>
                    ) : (
                      <a 
                        href={method.href} 
                        target={method.href?.startsWith('http') ? "_blank" : undefined}
                        className={cn(
                          "text-white font-bold text-sm transition-colors block truncate",
                          method.isWhatsApp ? "hover:text-[#25D366]" : "hover:text-accent"
                        )}
                      >
                        {method.text}
                      </a>
                    )}
                    <p className="text-white/30 text-[9px] uppercase tracking-widest mt-1 flex items-center gap-2">
                      {method.label}
                      {method.isWhatsApp && <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 text-center md:text-left">
          <p>© {currentYear} Dezy Enterprise. Built with care in Derby, UK.</p>
          <div className="flex items-center gap-6 md:gap-10">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
