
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
    <div className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <header className="mb-20 text-center lg:text-left">
          <h1 className="font-headline text-5xl font-bold mb-6">Let's Start a Conversation</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Have a project in mind? We'd love to hear about it. Drop us a message or use one of our direct contact methods below.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-border/50">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required className="h-12 bg-secondary/30 border-none rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required className="h-12 bg-secondary/30 border-none rounded-xl" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="service">Interested Service</Label>
                <select id="service" className="w-full h-12 bg-secondary/30 border-none rounded-xl px-4 text-sm focus:ring-2 focus:ring-accent outline-none">
                  <option value="">Select a service</option>
                  <option value="arts">Dezy Arts (Design & Print)</option>
                  <option value="studios">Dezy Studios (Photo & Video)</option>
                  <option value="both">Both / General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea id="message" placeholder="Tell us about your project..." className="min-h-[150px] bg-secondary/30 border-none rounded-xl p-4" required />
              </div>

              <Button type="submit" className="w-full h-14 rounded-xl bg-accent hover:bg-accent/90 text-lg font-bold shadow-lg shadow-accent/20">
                Send Message <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-10">
            <div className="grid gap-8">
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shrink-0 shadow-lg">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Email Us</h4>
                  <p className="text-muted-foreground mb-2">Our team is ready to assist you via email.</p>
                  <a href="mailto:dbinda805@gmail.com" className="text-accent font-bold text-lg hover:underline">dbinda805@gmail.com</a>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shrink-0 shadow-lg">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">WhatsApp Chat</h4>
                  <p className="text-muted-foreground mb-2">Prefer instant messaging? Chat with us directly.</p>
                  <a href="https://wa.me/237671422712" className="text-accent font-bold text-lg hover:underline">+237 671 42 27 12</a>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shrink-0 shadow-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Visit Us</h4>
                  <p className="text-muted-foreground mb-2">Our creative hub is located in the heart of Derby.</p>
                  <p className="text-foreground font-bold text-lg">Derby, United Kingdom</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-auto h-[300px] bg-secondary rounded-[2.5rem] relative overflow-hidden border">
              <div className="absolute inset-0 bg-primary/5 flex items-center justify-center flex-col p-10 text-center">
                 <MapPin className="w-12 h-12 text-accent mb-4 opacity-50" />
                 <p className="font-bold text-lg">Interactive Map Coming Soon</p>
                 <p className="text-sm text-muted-foreground">Derby, UK Headquarters</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
