import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'About Our Journey', href: '/about' },
    { name: 'Our Portfolio', href: '/portfolio' },
    { name: 'Work With Us', href: '/contact' },
  ];

  const services = [
    { name: 'Dezy Arts (Design & Print)', href: '/arts', color: 'hover:text-[#FF6B35]' },
    { name: 'Dezy Studios (Media)', href: '/studios', color: 'hover:text-[#06A77D]' },
    { name: 'Graphic Branding', href: '/arts' },
    { name: 'Video Production', href: '/studios' },
  ];

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-32 pb-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Column */}
          <div className="flex flex-col gap-8">
            <Link href="/" className="group flex items-center gap-3">
              <div className="w-10 h-10 bg-white flex items-center justify-center rounded-xl transition-transform group-hover:scale-110">
                <span className="text-black font-headline text-xl font-bold italic">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-xl leading-none tracking-tight text-white">DEZY</span>
                <span className="text-[9px] tracking-[0.3em] font-bold text-white/40">ENTERPRISE</span>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs font-medium">
              A dual-division creative house specializing in artisanal craft and cinematic production. Based in Derby, serving the world.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, href: 'https://facebook.com/dezyarts' },
                { icon: Instagram, href: '#' },
                { icon: Phone, href: 'https://wa.me/237671422712' },
              ].map((social, i) => (
                <Link 
                  key={i} 
                  href={social.href} 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-accent hover:bg-white/5 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline font-bold text-[10px] uppercase tracking-[0.4em] text-white/20 mb-10">Exploration</h4>
            <ul className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/60 hover:text-white text-sm font-medium transition-colors flex items-center group">
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 ml-2 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services/Divisions */}
          <div>
            <h4 className="font-headline font-bold text-[10px] uppercase tracking-[0.4em] text-white/20 mb-10">Expertise</h4>
            <ul className="flex flex-col gap-6">
              {services.map((service) => (
                <li key={service.name}>
                  <Link 
                    href={service.href} 
                    className={`text-white/60 text-sm font-medium transition-colors ${service.color || 'hover:text-white'}`}
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-headline font-bold text-[10px] uppercase tracking-[0.4em] text-white/20 mb-10">Connect</h4>
            <ul className="flex flex-col gap-8">
              <li className="flex gap-4 items-start">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold text-sm">Derby, UK</p>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest mt-1">Headquarters</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <a href="mailto:dbinda805@gmail.com" className="text-white hover:text-accent font-bold text-sm transition-colors">dbinda805@gmail.com</a>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest mt-1">Creative Inquiries</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">
          <p>© {currentYear} Dezy Enterprise. All rights reserved.</p>
          <div className="flex items-center gap-10">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <span className="text-white/10 hidden md:inline">•</span>
            <p className="text-white/40">Crafted with Excellence</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;