"use client";

import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function ContactPage() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
  };

  return (
    <div className="py-32 bg-background min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <header className="mb-32 text-center lg:text-left">
          <span className="text-accent font-bold tracking-[0.5em] uppercase text-[10px] mb-6 block">Get In Touch</span>
          <h1 className="font-headline text-6xl md:text-8xl font-bold mb-10 text-white tracking-tighter leading-none">LET'S START <br/>THE JOURNEY</h1>
          <p className="text-xl md:text-2xl text-white/40 max-w-2xl leading-relaxed">
            Have a project that needs a sophisticated touch? We'd love to hear about it.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-24">
          {/* Form */}
          <div className="bg-card p-10 md:p-16 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl pointer-events-none" />
            <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Full Name</Label>
                  <Input id="name" placeholder="Derrick Binda" required className="h-16 bg-white/5 border-white/10 text-white rounded-[1.5rem] focus:border-accent transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Email Address</Label>
                  <Input id="email" type="email" placeholder="derrick@dezy.com" required className="h-16 bg-white/5 border-white/10 text-white rounded-[1.5rem] focus:border-accent transition-all placeholder:text-white/20" />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="service" className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Interested Division</Label>
                <select id="service" className="w-full h-16 bg-white/5 border border-white/10 text-white rounded-[1.5rem] px-6 text-sm focus:border-accent outline-none appearance-none transition-all">
                  <option value="" className="bg-card">Select a division</option>
                  <option value="arts" className="bg-card">Dezy Arts (Design & Print)</option>
                  <option value="studios" className="bg-card">Dezy Studios (Photo & Video)</option>
                  <option value="both" className="bg-card">Collaborative Project</option>
                </select>
              </div>

              <div className="space-y-3">
                <Label htmlFor="message" className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Your Vision</Label>
                <Textarea id="message" placeholder="Tell us about the remarkable project you have in mind..." className="min-h-[200px] bg-white/5 border-white/10 text-white rounded-[1.5rem] p-6 focus:border-accent transition-all placeholder:text-white/20" required />
              </div>

              <Button type="submit" className="w-full h-20 rounded-[2rem] bg-white text-black hover:bg-white/90 text-xl font-bold shadow-2xl hover:scale-[1.02] transition-all">
                SEND MESSAGE <Send className="ml-3 w-6 h-6" />
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-16 py-10">
            <div className="grid gap-16">
              <div className="flex gap-8 items-start">
                <div className="w-20 h-20 rounded-[1.5rem] bg-white/5 flex items-center justify-center shrink-0 border border-white/5 transition-transform hover:scale-110">
                  <Mail className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-3">Email Us</h4>
                  <a href="mailto:dbinda805@gmail.com" className="text-white font-bold text-3xl hover:text-accent transition-colors block">dbinda805@gmail.com</a>
                  <p className="text-white/40 mt-3 text-lg font-medium leading-relaxed">Our creative directors are ready to assist you.</p>
                </div>
              </div>

              <div className="flex gap-8 items-start">
                <div className="w-20 h-20 rounded-[1.5rem] bg-white/5 flex items-center justify-center shrink-0 border border-white/5 transition-transform hover:scale-110">
                  <MessageSquare className="w-8 h-8 text-[#06A77D]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-3">WhatsApp</h4>
                  <a href="https://wa.me/237671422712" className="text-white font-bold text-3xl hover:text-[#06A77D] transition-colors block">+237 671 42 27 12</a>
                  <p className="text-white/40 mt-3 text-lg font-medium leading-relaxed">Direct message for immediate creative inquiries.</p>
                </div>
              </div>

              <div className="flex gap-8 items-start">
                <div className="w-20 h-20 rounded-[1.5rem] bg-white/5 flex items-center justify-center shrink-0 border border-white/5 transition-transform hover:scale-110">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-3">Location</h4>
                  <p className="text-white font-bold text-3xl">Derby, United Kingdom</p>
                  <p className="text-white/40 mt-3 text-lg font-medium leading-relaxed">Operating internationally from the heart of the UK.</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-auto h-[350px] bg-card rounded-[3.5rem] relative overflow-hidden border border-white/5 group">
              <div className="absolute inset-0 bg-primary/5 flex items-center justify-center flex-col p-10 text-center transition-all group-hover:bg-primary/10">
                 <MapPin className="w-16 h-16 text-accent mb-6 animate-bounce" />
                 <p className="font-bold text-2xl text-white mb-2">Creative Hub: Derby</p>
                 <p className="text-sm text-white/40 uppercase tracking-[0.3em]">United Kingdom Headquarters</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}