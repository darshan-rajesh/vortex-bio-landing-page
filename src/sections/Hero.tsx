import React from 'react';
import { ArrowUpRight, Play, TrendingUp, Dna, Microscope, Cpu, Layers, Activity } from 'lucide-react';
import { BiologicalVisual } from '../visuals/BiologicalVisual';
import { ScrollReveal } from '../components/ScrollReveal';

export const Hero: React.FC = () => {
  const categoryPills = [
    { label: 'Molecular Biology', icon: <Dna className="w-3.5 h-3.5" /> },
    { label: 'CRISPR Models', icon: <Microscope className="w-3.5 h-3.5" /> },
    { label: 'Synthetic Bio', icon: <Activity className="w-3.5 h-3.5" /> },
    { label: 'Cellular Systems', icon: <Layers className="w-3.5 h-3.5" /> },
    { label: 'Bioinformatics', icon: <Cpu className="w-3.5 h-3.5" /> },
  ];

  return (
    <section className="relative pt-32 pb-16 md:pt-36 md:pb-24 bg-[#fafbfc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* TOP ASYMMETRIC FLOATING CARDS & PREVIEW ROW */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-8">
          
          {/* Card 1: Statistical Metrics Badge */}
          <div className="md:col-span-5">
            <ScrollReveal direction="down" delay={0.1} duration={0.6}>
              <div className="flex items-center gap-4 p-5 rounded-3xl bg-zinc-100/90 border border-zinc-200/80 shadow-xs">
                <div className="flex-1 bg-zinc-950 text-white p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                      <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                      <span>320+</span>
                    </div>
                    <p className="text-[11px] text-zinc-300 font-sans mt-0.5">Bio-Assets Analyzed</p>
                  </div>
                </div>

                <div className="flex-1 bg-white text-zinc-950 p-4 rounded-2xl border border-zinc-200/80 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-extrabold font-mono">14+</div>
                    <p className="text-[11px] text-zinc-500 font-sans">Research Models</p>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-900">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Card 2: Small Video Preview Card */}
          <div className="md:col-span-4">
            <ScrollReveal direction="down" delay={0.2} duration={0.6}>
              <div className="p-4 rounded-3xl bg-white border border-zinc-200/80 shadow-xs flex items-center justify-between gap-4">
                <div className="space-y-1 pl-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-zinc-100 text-zinc-700 border border-zinc-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
                    03:42 Overview
                  </span>
                  <h4 className="text-sm font-bold text-zinc-950 leading-tight">Watch Research Insights</h4>
                  <p className="text-[11px] text-zinc-500">Sub-cellular Dynamics</p>
                </div>
                
                <div className="w-16 h-16 rounded-2xl bg-zinc-950 flex items-center justify-center text-white shrink-0 cursor-pointer hover:bg-zinc-800 transition-colors shadow-md">
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>

        {/* MAIN ASYMMETRIC HERO COMPOSITION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* LEFT: Oversized Lightweight Editorial Typography */}
          <div className="lg:col-span-6 flex flex-col items-start pt-4 space-y-8">
            <ScrollReveal direction="up" delay={0.2} duration={0.8}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-zinc-950 tracking-tight leading-[0.98]">
                Decoding <br />
                <span className="font-normal text-zinc-950">the living</span> <br />
                systems of <br />
                <span className="font-semibold text-zinc-950">tomorrow.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.3} duration={0.7}>
              <p className="text-base sm:text-lg text-zinc-600 max-w-lg font-normal leading-relaxed">
                Explore the forefront of biotechnology with VORTEX BIO—where structural biology meets generative computational modeling to accelerate therapeutic breakthroughs.
              </p>
            </ScrollReveal>

            {/* CTAs */}
            <ScrollReveal direction="up" delay={0.4} duration={0.6}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#technology"
                  className="px-8 py-4 rounded-full bg-zinc-950 text-white font-medium text-sm hover:bg-zinc-800 transition-all shadow-sm flex items-center gap-2 group"
                >
                  <span>Explore Platform</span>
                  <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>

                <a
                  href="#about"
                  className="px-8 py-4 rounded-full border border-zinc-300 text-zinc-900 font-medium text-sm hover:border-zinc-950 hover:bg-zinc-950/5 transition-all"
                >
                  View Our Research →
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* RIGHT: Large Microscopic Biological Visual with Translucent Overlay */}
          <div className="lg:col-span-6 relative">
            <ScrollReveal direction="left" delay={0.3} duration={0.9}>
              <div className="relative rounded-[32px] overflow-hidden border border-zinc-200/80 shadow-2xl bg-zinc-950 group">
                
                {/* Organic 3D Canvas Visual Stage */}
                <BiologicalVisual />

                {/* Translucent Bottom Glass Panel Overlay */}
                <div className="absolute inset-x-4 bottom-4 p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white flex items-center justify-between shadow-2xl">
                  <div className="space-y-1 max-w-xs">
                    <span className="text-[10px] font-mono tracking-widest text-cyan-300 uppercase font-semibold">
                      DISCOVER OUR PLATFORM
                    </span>
                    <h4 className="text-sm font-bold text-white leading-snug">
                      Explore computational biology, molecular simulation & cellular intelligence.
                    </h4>
                  </div>

                  <a
                    href="#technology"
                    className="w-12 h-12 rounded-full bg-white text-zinc-950 flex items-center justify-center hover:scale-105 transition-transform shrink-0 shadow-lg"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>

        {/* BOTTOM HORIZONTAL CATEGORY PILLS BAR */}
        <ScrollReveal direction="up" delay={0.5} duration={0.7}>
          <div className="mt-16 pt-8 border-t border-zinc-200/80 flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
            {categoryPills.map((pill) => (
              <div
                key={pill.label}
                className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-zinc-100/80 border border-zinc-200/80 text-zinc-800 text-xs font-medium hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition-all duration-300 cursor-pointer shrink-0 group"
              >
                <span className="text-zinc-500 group-hover:text-cyan-400 transition-colors">
                  {pill.icon}
                </span>
                <span>{pill.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
