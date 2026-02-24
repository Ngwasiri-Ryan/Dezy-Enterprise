"use client";

import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from '@/lib/utils';

export default function ContactPage() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
  };

  const faqs = [
    {
      question: "What is your photography style?",
      answer: "At Dezy Studios, we curate moods and craft visual narratives that resonate. Our style is cinematic, sophisticated, and focused on capturing authentic moments with technical mastery and creative vision."
    },
    {
      question: "How long does it take to get the final photos/videos?",
      answer: "Turnaround times vary by project complexity. Generally, professional photography sessions are delivered within 1-2 weeks, while cinematic video productions typically take 3-4 weeks for high-end post-production."
    },
    {
      question: "Can I request custom graphic design work?",
      answer: "Absolutely. Dezy Arts specializes in bespoke brand identity, logo design, and professional marketing materials. We take your vague ideas and turn them into masterpieces that stand out."
    },
    {
      question: "How do I order a custom product?",
      answer: "To order custom apparel, merchandise, or engraved pieces, reach out through this form with your vision. We'll provide a tailored quote and timeline based on your specific artisanal requirements."
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      <div className="fixed inset-0 z-0 bg-grain pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 pt-32 pb-40">
        <header className="mb-24 text-center">
          <span className="text-accent font-bold tracking-[0.5em] uppercase text-[10px] mb-6 block">Get In Touch</span>
          <h1 className="font-headline text-6xl md:text-8xl font-bold mb-10 text-white tracking-tighter leading-none">LET'S START <br/>THE JOURNEY</h1>
          <p className="text-xl md:text-2xl text-white/40 max-w-2xl mx-auto leading-relaxed">
            Have a project that needs a sophisticated touch? We'd love to hear about it.
          </p>
        </header>

        {/* FAQ Section - Following Style Guide */}
        <section className="mb-40 max-w-[900px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-accent font-bold tracking-[0.15em] uppercase text-[10px] mb-4 block">FAQ</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-white mb-4">Questions & Answers</h2>
            <p className="text-white/40 text-lg">Everything you need to know about working with Dezy Enterprise</p>
          </div>

          <Accordion type="single" collapsible className="w-full bg-card rounded-[1.5rem] border border-white/5 overflow-hidden shadow-2xl">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className={cn(
                  "border-b border-white/5 last:border-0",
                  "hover:bg-white/[0.02] transition-colors"
                )}
              >
                <AccordionTrigger className="px-8 py-7 hover:no-underline group [&[data-state=open]>div>svg]:rotate-45">
                  <div className="flex items-center justify-between w-full pr-8">
                    <span className="font-headline text-xl font-semibold text-white group-hover:text-accent transition-colors text-left">
                      {faq.question}
                    </span>
                    <Plus className="w-6 h-6 text-accent shrink-0 transition-transform duration-300 ease-out" />
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-10 pt-2 text-white/60 text-lg leading-relaxed border-l-4 border-accent">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <div className="grid lg:grid-cols-2 gap-24">
          {/* Form */}
          <div className="bg-card p-10 md:p-16 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden h-fit">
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
          <div className="flex flex-col gap-16">
            <div className="grid gap-12">
              <div className="flex gap-8 items-start group">
                <div className="w-16 h-16 rounded-[1.2rem] bg-white/5 flex items-center justify-center shrink-0 border border-white/5 transition-all group-hover:scale-110 group-hover:border-accent/30">
                  <Mail className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 mb-3">Email Us</h4>
                  <a href="mailto:dbinda805@gmail.com" className="text-white font-bold text-2xl hover:text-accent transition-colors block">dbinda805@gmail.com</a>
                  <p className="text-white/40 mt-2 text-base leading-relaxed">Our creative directors are ready to assist you.</p>
                </div>
              </div>

              <div className="flex gap-8 items-start group">
                <div className="w-16 h-16 rounded-[1.2rem] bg-white/5 flex items-center justify-center shrink-0 border border-white/5 transition-all group-hover:scale-110 group-hover:border-[#06A77D]/30">
                  <MessageSquare className="w-7 h-7 text-[#06A77D]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 mb-3">WhatsApp</h4>
                  <a href="https://wa.me/237671422712" className="text-white font-bold text-2xl hover:text-[#06A77D] transition-colors block">+237 671 42 27 12</a>
                  <p className="text-white/40 mt-2 text-base leading-relaxed">Direct message for immediate creative inquiries.</p>
                </div>
              </div>

              <div className="flex gap-8 items-start group">
                <div className="w-16 h-16 rounded-[1.2rem] bg-white/5 flex items-center justify-center shrink-0 border border-white/5 transition-all group-hover:scale-110 group-hover:border-white/20">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 mb-3">Location</h4>
                  <p className="text-white font-bold text-2xl">Derby, United Kingdom</p>
                  <p className="text-white/40 mt-2 text-base leading-relaxed">Operating internationally from the heart of the UK.</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 h-[300px] bg-card rounded-[3rem] relative overflow-hidden border border-white/5 group">
              <div className="absolute inset-0 bg-accent/5 flex items-center justify-center flex-col p-10 text-center transition-all group-hover:bg-accent/10">
                 <MapPin className="w-12 h-12 text-accent mb-6 animate-bounce" />
                 <p className="font-bold text-xl text-white mb-2 tracking-tight">Creative Hub: Derby</p>
                 <p className="text-[9px] text-white/40 uppercase tracking-[0.3em] font-bold">United Kingdom Headquarters</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}