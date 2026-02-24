
import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white flex items-center justify-center rounded-lg">
                <span className="text-primary font-headline text-xl font-bold italic">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-xl leading-none tracking-tight">DEZY</span>
                <span className="text-[10px] tracking-[0.2em] font-medium text-white/60">ENTERPRISE</span>
              </div>
            </Link>
            <p className="text-white/60 leading-relaxed max-w-xs">
              Creative design and visual production house delivering excellence through Dezy Arts and Dezy Studios. Based in Derby, UK.
            </p>
            <div className="flex items-center gap-4">
              <Link href="https://facebook.com/dezyarts" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="https://wa.me/237671422712" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Phone className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-white/60">
              <li><Link href="/about" className="hover:text-accent transition-colors">About Our Journey</Link></li>
              <li><Link href="/portfolio" className="hover:text-accent transition-colors">Our Portfolio</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Work With Us</Link></li>
              <li><Link href="/arts" className="hover:text-accent transition-colors">Dezy Arts</Link></li>
              <li><Link href="/studios" className="hover:text-accent transition-colors">Dezy Studios</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6">Services</h4>
            <ul className="flex flex-col gap-4 text-white/60 text-sm">
              <li>Graphic Design & Branding</li>
              <li>Custom Screen Printing</li>
              <li>Resin Art & Engraving</li>
              <li>Professional Photography</li>
              <li>Videography & Editing</li>
              <li>Marketing Campaigns</li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6">Get In Touch</h4>
            <ul className="flex flex-col gap-4 text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>Derby, United Kingdom</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:dbinda805@gmail.com" className="hover:text-accent transition-colors">dbinda805@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:+237671422712" className="hover:text-accent transition-colors">+237 671 42 27 12</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Dezy Enterprise. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
