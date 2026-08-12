import { useState } from 'react';
import { SectionLabel } from '../components/SectionLabel';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArrowUpRight } from 'lucide-react';

interface Capability {
  num: string;
  title: string;
  desc: string;
}

const capabilities: Capability[] = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'Screen billions of cryptic protein pockets against novel chemical classes. Our generative AI models identify druggable targets that traditional computational methods miss entirely.',
  },
  {
    num: '02',
    title: 'Modeling',
    desc: 'Predict binding affinities, solvation energy, and conformational changes with sub-angstrom spatial precision using physics-informed neural network architectures.',
  },
  {
    num: '03',
    title: 'Simulation',
    desc: 'Run multi-million atom molecular dynamics simulations in real time. Graph neural networks capture complex atomic interactions across biologically relevant timescales.',
  },
  {
    num: '04',
    title: 'Translation',
    desc: 'Optimize ADMET parameters, selectivity profiles, and synthetic accessibility before wet-lab validation. Close the loop between computation and empirical proof.',
  },
];

export const Capabilities: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="capabilities" className="py-24 md:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* SECTION HEADLINE */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col items-start space-y-6 max-w-4xl mb-16 md:mb-24">
            <SectionLabel number="05" text="Capabilities" />
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-zinc-950 tracking-tight leading-[1.02]">
              From initial signal <br />
              <span className="font-semibold text-zinc-950">to optimized compound.</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* EDITORIAL LIST */}
        <div className="border-t border-zinc-200/80">
          {capabilities.map((cap, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <ScrollReveal key={cap.num} direction="up" delay={0.05 * idx} duration={0.6}>
                <div
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="border-b border-zinc-200/80 group cursor-default"
                >
                  <div className="py-8 md:py-10 flex items-start md:items-center justify-between gap-6 md:gap-12">

                    {/* Left: Number + Title */}
                    <div className="flex items-start md:items-center gap-6 md:gap-10 flex-1 min-w-0">
                      <span className={`text-sm font-mono font-bold transition-colors duration-400 shrink-0 ${
                        isHovered ? 'text-cyan-600' : 'text-zinc-300'
                      }`}>
                        {cap.num}
                      </span>

                      <div className="flex-1 min-w-0">
                        <h3 className={`text-2xl md:text-3xl lg:text-4xl font-light tracking-tight transition-colors duration-400 ${
                          isHovered ? 'text-zinc-950' : 'text-zinc-700'
                        }`}>
                          {cap.title}
                        </h3>

                        {/* Expanding description */}
                        <div className={`overflow-hidden transition-all duration-500 ease-out ${
                          isHovered ? 'max-h-32 opacity-100 mt-3' : 'max-h-0 opacity-0'
                        }`}>
                          <p className="text-sm md:text-base text-zinc-500 leading-relaxed max-w-xl">
                            {cap.desc}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right: Arrow */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-400 ${
                      isHovered
                        ? 'bg-zinc-950 text-white rotate-0'
                        : 'bg-zinc-100 text-zinc-400 -rotate-45'
                    }`}>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>

                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
