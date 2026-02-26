"use client";

import React, { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Download, ExternalLink, Share2, Sparkles, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { portfolioItems } from '@/lib/portfolio-data';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

function getDivisionLabel(category: string) {
  switch (category) {
    case 'Web':
      return 'Digital Solutions';
    case 'Photography':
      return 'Dezy Studios — Photography';
    case 'Hoodies':
    case 'T-Shirts':
    case 'Mugs':
    case 'Accessories':
      return 'Dezy Arts — Merchandise';
    case 'Resin Art':
      return 'Dezy Arts — Resin Collection';
    default:
      return 'Dezy Enterprise';
  }
}

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { toast } = useToast();
  const project = portfolioItems.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  const handleDownload = () => {
    window.open(project.src, '_blank');
    toast({
      title: "Download Started",
      description: "Opening high-resolution image in a new tab for download.",
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: project.title,
          text: project.desc,
          url: window.location.href,
        });
      } catch (error: any) {
        if (error.name !== 'AbortError') {
          navigator.clipboard.writeText(window.location.href);
          toast({
            title: "Link Copied",
            description: "Project link copied to clipboard.",
          });
        }
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "Project link copied to clipboard.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background relative pb-24 md:pb-40">
      <div className="fixed inset-0 z-0 bg-grain pointer-events-none" />

      {/* Header / Back Navigation */}
      <nav className="fixed top-20 left-0 w-full z-50 px-6 lg:px-12 pointer-events-none">
        <div className="max-w-[1400px] mx-auto">
          <Button
            asChild
            variant="outline"
            className="pointer-events-auto border-white/10 bg-black/40 backdrop-blur-xl text-white hover:bg-white hover:text-black rounded-full px-6 h-12 transition-all shadow-2xl"
          >
            <Link href="/portfolio" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> BACK TO PROJECTS
            </Link>
          </Button>
        </div>
      </nav>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-32 md:pt-40 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">

          {/* Content Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <header className="mb-10 md:mb-12">
              <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px] mb-6 block">
                {getDivisionLabel(project.category)}
              </span>
              <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-tight">
                {project.title}
              </h1>
              <div className="flex flex-wrap gap-3 mb-10">
                <span className="bg-white/5 border border-white/10 text-white/60 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {project.category}
                </span>
                {project.category === 'Web' && (
                  <span className="bg-[#06A77D]/10 border border-[#06A77D]/20 text-[#06A77D] px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                    <Handshake className="w-3 h-3" /> PARTNER PROJECT
                  </span>
                )}
              </div>
              <p className="text-white/40 text-lg md:text-xl leading-relaxed font-medium">
                {project.desc}
              </p>
            </header>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16 md:mb-20">
              <Button
                onClick={handleDownload}
                className="bg-white text-black hover:bg-accent hover:text-white h-16 rounded-2xl px-10 font-bold text-lg shadow-2xl transition-all"
              >
                DOWNLOAD WORK <Download className="ml-3 w-5 h-5" />
              </Button>
              {project.link ? (
                <Button
                  asChild
                  variant="outline"
                  className="border-white/10 text-white hover:bg-white/5 h-16 rounded-2xl px-10 font-bold text-lg transition-all"
                >
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    VISIT LIVE <ExternalLink className="ml-3 w-5 h-5 text-[#06A77D]" />
                  </a>
                </Button>
              ) : (
                <Button
                  onClick={handleShare}
                  variant="outline"
                  className="border-white/10 text-white hover:bg-white/5 h-16 rounded-2xl px-10 font-bold text-lg transition-all"
                >
                  SHARE PROJECT <Share2 className="ml-3 w-5 h-5" />
                </Button>
              )}
            </div>

            {/* Project Details Grid */}
            <div className="grid grid-cols-2 gap-8 border-t border-white/5 pt-12 md:pt-16">
              <div>
                <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em] mb-3">Division</p>
                <p className="text-white font-medium text-lg">{getDivisionLabel(project.category)}</p>
              </div>
              <div>
                <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em] mb-3">Category</p>
                <p className="text-white font-medium text-lg">{project.category}</p>
              </div>
              <div className="col-span-2">
                <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em] mb-3">Deliverables</p>
                <p className="text-white font-medium text-lg">
                  {project.category} Strategy, {project.category} Execution, High-Res Visuals
                </p>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-7">
            <div className={cn(
              "relative rounded-[3rem] md:rounded-[4rem] overflow-hidden bg-card border border-white/10 shadow-2xl group",
              project.aspect
            )}>
              <Image
                src={project.src}
                alt={project.title}
                fill
                className="object-cover transition-all duration-1000 group-hover:scale-105"
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="absolute top-8 right-8 md:top-12 md:right-12">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-black/40 backdrop-blur-2xl border border-white/10 flex items-center justify-center text-accent">
                  <span className="sr-only">Featured</span>
                  <Sparkles className="w-6 h-6 md:w-8 md:h-8" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
