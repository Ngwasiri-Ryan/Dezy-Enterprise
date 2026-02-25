"use client";

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, MessageCircle, Instagram, Facebook, ArrowRight, Loader2 } from 'lucide-react';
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
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSending(true);

    try {
      // Initialize time field with current timestamp
      const timeInput = formRef.current.querySelector('input[name="time"]') as HTMLInputElement;
      if (timeInput) {
        timeInput.value = new Date().toLocaleString();
      }

      await emailjs.sendForm(
        'service_imgu6bk',
        'template_2onia58',
        formRef.current,
        'gzj-1Y3_Y47IqP2CV'
      );

      toast({
        title: "Message Sent!",
        description: "Thank you for contacting Dezy Enterprise. We will respond shortly.",
      });

      formRef.current.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Something went wrong. Please try again or contact us via WhatsApp.",
      });
    } finally {
      setIsSending(false);
    }
  };

  const socialLinks = [
    { name: 'Instagram', handle: '@dezyarts', platform: 'Visual Portfolio', href: 'https://instagram.com/dezyarts', color: 'hover:border-[#E1306C]/30 hover:bg-[#E1306C]/5', icon: Instagram },
    { name: 'Facebook', handle: 'DezyStudios', platform: 'Updates & News', href: 'https://facebook.com/DezyStudios', color: 'hover:border-[#1877F2]/30 hover:bg-[#1877F2]/5', icon: Facebook },
    { name: 'TikTok', handle: '@dezyarts', platform: 'Behind The Scenes', href: 'https://www.tiktok.com/@dezyarts', color: 'hover:border-white/20 hover:bg-white/5', icon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.33-.85.51-1.44 1.43-1.58 2.41-.05.35-.06.71-.01 1.07.13.98.81 1.86 1.73 2.22.69.29 1.48.33 2.19.1.91-.25 1.71-1 2.04-1.89.2-.5.25-1.05.25-1.58.01-4.24-.01-8.49.02-12.73z"/>
      </svg>
    )},
    { name: 'Threads', handle: '@dezyarts', platform: 'Daily Inspiration', href: 'https://threads.net/@dezyarts', color: 'hover:border-white/20 hover:bg-white/5', icon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.443 2.1c2.193 0 3.737.404 4.885 1.272 1.148.868 1.81 2.21 1.81 3.998v4.612c0 1.25-.446 2.302-1.298 3.09-.852.788-2.035 1.218-3.414 1.218-1.558 0-2.812-.514-3.616-1.464-.804-.95-1.222-2.316-1.222-3.954V8.472c0-1.638.418-3.004 1.222-3.954.804-.95 2.058-1.464 3.616-1.464 1.379 0 2.562.43 3.414 1.218.852.788 1.298 1.84 1.298 3.09V12c0 2.946-1.124 5.254-3.238 6.64-2.114 1.386-4.99 1.954-8.24 1.954-3.25 0-6.126-.568-8.24-1.954-2.114-1.386-3.238-3.694-3.238-6.64v-1.6c0-2.946 1.124-5.254 3.238-6.64C4.302 2.426 7.178 1.858 10.428 1.858c.68 0 1.352.025 2.015.074.053-.01.106-.02.16-.032zm-2.015 16.488c2.902 0 5.432-.507 7.222-1.68 1.79-1.173 2.724-3.078 2.724-5.558v-4.612c0-1.424-.51-2.484-1.358-3.126-.848-.642-1.764-.972-3.466-.972-1.272 0-2.226.418-2.822 1.122-.596.704-.91 1.758-.91 3.11v2.4c0 1.352.314 2.406.91 3.11.596.704 1.55 1.122 2.822 1.122 1.07 0 1.922-.32 2.502-.924.58-.604.898-1.456.898-2.438V9.3c0-.982-.318-1.834-.898-2.438-.58-.604-1.432-.924-2.502-.924-1.272 0-2.226.418-2.822 1.122-.596.704-.91 1.758-.91 3.11V12c0 2.48 1.234 4.385 3.024 5.558 1.79 1.173 4.32 1.68 7.222 1.68z"/>
      </svg>
    )},
  ];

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

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 pt-24 md:pt-32 pb-24 md:pb-40">
        <header className="mb-16 md:mb-24 text-center">
          <span className="text-accent font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-6 block">Get In Touch</span>
          <h1 className="font-headline text-5xl sm:text-6xl md:text-8xl font-bold mb-8 md:mb-10 text-white tracking-tighter leading-none">LET'S START <br/>THE JOURNEY</h1>
          <p className="text-lg md:text-2xl text-white/40 max-w-2xl mx-auto leading-relaxed font-medium px-4">
            Have a project that needs a sophisticated touch? We'd love to hear about it.
          </p>
        </header>

        {/* FAQ Section */}
        <section className="mb-24 md:mb-40 max-w-[900px] mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-accent font-bold tracking-[0.1em] md:tracking-[0.15em] uppercase text-[9px] md:text-[10px] mb-4 block">FAQ</span>
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-white mb-4">Questions & Answers</h2>
            <p className="text-white/40 text-base md:text-lg font-medium">Everything you need to know about working with Dezy Enterprise</p>
          </div>

          <Accordion type="single" collapsible className="w-full bg-card rounded-[2rem] md:rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className={cn(
                  "border-b border-white/5 last:border-0",
                  "hover:bg-white/[0.02] transition-colors"
                )}
              >
                <AccordionTrigger className="px-6 md:px-8 py-6 md:py-8 hover:no-underline group">
                  <div className="flex items-center justify-between w-full pr-4 md:pr-8">
                    <span className="font-headline text-lg md:text-xl font-bold text-white group-hover:text-accent transition-colors text-left leading-snug">
                      {faq.question}
                    </span>
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center group-data-[state=open]:rotate-45 transition-transform duration-500 border border-white/5 shrink-0">
                      <span className="text-xl md:text-2xl font-light text-accent">+</span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 md:px-8 pb-8 md:pb-10 pt-2 text-white/60 text-base md:text-lg leading-relaxed border-l-4 border-accent ml-6 md:ml-8 mr-6 md:mr-8 bg-white/[0.01] rounded-xl mb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          {/* Form */}
          <div className="bg-card p-8 md:p-16 rounded-[3rem] md:rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden h-fit">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl pointer-events-none" />
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 md:space-y-10 relative z-10">
              {/* Hidden field for timestamp */}
              <input type="hidden" name="time" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                <div className="space-y-4">
                  <Label htmlFor="name" className="text-white/60 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">Full Name</Label>
                  <Input 
                    id="name" 
                    name="name"
                    placeholder="Derrick Binda" 
                    required 
                    className="h-14 md:h-16 bg-white/5 border-white/10 text-white rounded-2xl focus:border-accent transition-all placeholder:text-white/20 text-sm md:text-base" 
                  />
                </div>
                <div className="space-y-4">
                  <Label htmlFor="from_email" className="text-white/60 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">Email Address</Label>
                  <Input 
                    id="from_email" 
                    name="from_email"
                    type="email" 
                    placeholder="hello@example.com" 
                    required 
                    className="h-14 md:h-16 bg-white/5 border-white/10 text-white rounded-2xl focus:border-accent transition-all placeholder:text-white/20 text-sm md:text-base" 
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label htmlFor="service" className="text-white/60 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">Interested Division</Label>
                <div className="relative">
                  <select 
                    id="service" 
                    name="service"
                    required
                    className="w-full h-14 md:h-16 bg-white/5 border border-white/10 text-white rounded-2xl px-6 text-xs md:text-sm focus:border-accent outline-none appearance-none transition-all cursor-pointer"
                  >
                    <option value="" className="bg-card">Select a division</option>
                    <option value="Dezy Arts (Design & Print)" className="bg-card">Dezy Arts (Design & Print)</option>
                    <option value="Dezy Studios (Photo & Video)" className="bg-card">Dezy Studios (Photo & Video)</option>
                    <option value="Collaborative Project" className="bg-card">Collaborative Project</option>
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-20">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Label htmlFor="message" className="text-white/60 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">Your Vision</Label>
                <Textarea 
                  id="message" 
                  name="message"
                  placeholder="Tell us about the remarkable project you have in mind..." 
                  className="min-h-[150px] md:min-h-[200px] bg-white/5 border-white/10 text-white rounded-2xl p-6 focus:border-accent transition-all placeholder:text-white/20 text-sm md:text-base" 
                  required 
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSending}
                className="w-full h-16 md:h-20 rounded-[2rem] md:rounded-[2.5rem] bg-white text-black hover:bg-white/90 text-lg md:text-xl font-bold shadow-2xl hover:scale-[1.02] transition-all disabled:opacity-70 disabled:hover:scale-100"
              >
                {isSending ? (
                  <>SENDING... <Loader2 className="ml-3 w-5 h-5 md:w-6 md:h-6 animate-spin" /></>
                ) : (
                  <>SEND MESSAGE <Send className="ml-3 w-5 h-5 md:w-6 md:h-6" /></>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info Column */}
          <div className="flex flex-col gap-10 md:gap-12">
            <div>
              <h2 className="font-headline text-2xl md:text-3xl font-bold text-white mb-8 md:mb-10 text-center sm:text-left">Contact Methods</h2>
              <div className="space-y-4 md:space-y-6">
                {/* WhatsApp Priority Card */}
                <a href="https://wa.link/o0x965" target="_blank" rel="noopener noreferrer" className="group block bg-[#25D366]/5 border border-[#25D366]/20 p-6 md:p-8 rounded-3xl hover:bg-[#25D366]/10 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 text-center sm:text-left">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#25D366] flex items-center justify-center shrink-0 shadow-lg shadow-[#25D366]/20">
                        <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-xl md:text-2xl mb-1">WhatsApp</h4>
                        <p className="text-white/50 text-sm md:text-base font-medium">Fastest way to reach us</p>
                      </div>
                    </div>
                    <Button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1FAF58] text-white rounded-xl px-6 h-11 md:h-12 font-bold group-hover:scale-105 transition-transform text-xs md:text-sm">
                      START CHAT
                    </Button>
                  </div>
                </a>

                {/* Phone Card */}
                <a href="tel:+447857369910" className="group block bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl hover:bg-white/10 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 text-center sm:text-left">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-accent/20 flex items-center justify-center shrink-0 border border-accent/20">
                      <Phone className="w-7 h-7 md:w-8 md:h-8 text-accent" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-xl md:text-2xl mb-1">+44 7857 369910</h4>
                      <p className="text-white/40 text-sm md:text-base font-medium">Available Mon-Fri, 9am-6pm GMT</p>
                    </div>
                  </div>
                </a>

                {/* Email Card */}
                <a href="mailto:info@dezyenterprise.com" className="group block bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl hover:bg-white/10 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 text-center sm:text-left">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                      <Mail className="w-7 h-7 md:w-8 md:h-8 text-white/60" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-xl md:text-2xl mb-1 text-wrap break-all">info@dezyenterprise.com</h4>
                      <p className="text-white/40 text-sm md:text-base font-medium">We reply within 24 hours</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-headline text-xl md:text-2xl font-bold text-white mb-6 md:mb-8 text-center sm:text-left">Follow Our Work</h3>
              <div className="grid gap-3 md:gap-4">
                {socialLinks.map((link, idx) => (
                  <a 
                    key={idx} 
                    href={link.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={cn(
                      "flex items-center justify-between min-h-[70px] md:h-20 px-6 md:px-8 rounded-2xl border border-white/10 transition-all duration-300 group",
                      link.color
                    )}
                  >
                    <div className="flex items-center gap-4 md:gap-5">
                      <link.icon className="w-5 h-5 md:w-6 md:h-6 text-white/40 group-hover:text-white transition-colors" />
                      <div>
                        <p className="text-white font-bold text-base md:text-lg leading-none mb-1">{link.name}</p>
                        <p className="text-white/30 text-[10px] md:text-xs font-medium uppercase tracking-widest">{link.handle} • {link.platform}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 md:w-5 h-5 text-white/20 group-hover:text-white transition-all transform group-hover:translate-x-2 shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-[2rem] md:rounded-[3rem] p-8 md:p-10 border border-white/5 relative overflow-hidden group">
              <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 text-center sm:text-left">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 md:w-7 md:h-7 text-accent" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl md:text-2xl mb-2">Derby, United Kingdom</h4>
                  <p className="text-white/40 text-sm md:text-base leading-relaxed font-medium">
                    Operating internationally from our UK headquarters. Available for global travel and remote design sessions.
                  </p>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}