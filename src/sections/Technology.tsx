import { useState } from 'react';
import { SectionLabel } from '../components/SectionLabel';
import { ScrollReveal } from '../components/ScrollReveal';
import { TechDynamicCanvas } from '../visuals/TechDynamicCanvas';
import { ArrowRight } from 'lucide-react';

export const Technology: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('comp-bio');

  const techList = [
    {
      id: 'comp-bio',
      num: '01',
      title: 'Computational Biology',
      desc: 'Simulating multi-million atom molecular clusters in real time with physics-informed graph neural networks.',
    },
    {
      id: 'mol-intel',
      num: '02',
      title: 'Molecular Intelligence',
      desc: 'De novo small molecule design trained on billions of structural chemical motifs for precision target affinity.',
    },
    {
      id: 'cell-img',
      num: '03',
      title: 'Cellular Imaging',
      desc: 'Sub-diffraction super-resolution imaging coupled with real-time automated morphological feature extraction.',
    },
    {
      id: 'ai-synth',
      num: '04',
      title: 'AI-Driven Discovery',
      desc: 'Automated robotic wet-lab integration closing the loop between digital molecular hypotheses and empirical proof.',
    },
  ];

  return (
    <section id="technology" className="py-24 md:py-36 bg-[#fafbfc]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* SECTION HEADLINE */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col items-start space-y-6 max-w-4xl mb-20">
            <SectionLabel number="03" text="Platform Technology" />
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-zinc-950 tracking-tight leading-[1.02]">
              The engines behind <br />
              <span className="font-semibold text-zinc-950">biological discovery.</span>
            </h2>
            <p className="text-zinc-500 text-base md:text-lg font-normal max-w-xl leading-relaxed">
              Four core technologies powering a unified computational biology platform.
            </p>
          </div>
        </ScrollReveal>

        {/* MAIN LAYOUT: List + Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* LEFT: Editorial vertical list */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="divide-y divide-zinc-200/80">
              {techList.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <ScrollReveal key={item.id} direction="up" delay={0.05 * idx} duration={0.6}>
                    <button
                      onClick={() => setActiveId(item.id)}
                      onMouseEnter={() => setActiveId(item.id)}
                      onFocus={() => setActiveId(item.id)}
                      className={`w-full text-left py-7 group cursor-pointer transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 rounded-lg ${
                        isActive ? 'opacity-100' : 'opacity-50 hover:opacity-80'
                      }`}
                      aria-pressed={isActive}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-5">
                          <span className={`text-sm font-mono font-bold transition-colors duration-300 mt-1 ${
                            isActive ? 'text-cyan-600' : 'text-zinc-400'
                          }`}>
                            {item.num}
                          </span>
                          <div>
                            <h3 className="text-lg md:text-xl font-semibold text-zinc-950 tracking-tight leading-snug">
                              {item.title}
                            </h3>
                            <div
                              className={`overflow-hidden transition-all duration-500 ${
                                isActive ? 'max-h-24 opacity-100 mt-2' : 'max-h-0 opacity-0'
                              }`}
                            >
                              <p className="text-sm text-zinc-500 leading-relaxed">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                        </div>

                        <ArrowRight
                          className={`w-4 h-4 mt-1.5 shrink-0 transition-all duration-300 ${
                            isActive
                              ? 'text-zinc-950 translate-x-1'
                              : 'text-zinc-300 group-hover:text-zinc-500'
                          }`}
                        />
                      </div>
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* RIGHT: One large biological visualization */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <ScrollReveal direction="up" delay={0.15} duration={0.8}>
              <div className="relative rounded-[24px] overflow-hidden border border-zinc-200/80 bg-[#fafbfc] aspect-[4/3] lg:aspect-auto lg:h-[480px]">
                <TechDynamicCanvas activeId={activeId} />

                {/* Small metadata overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-zinc-200/60">
                    {techList.find(t => t.id === activeId)?.title}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-zinc-200/60">
                    LIVE VISUALIZATION
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};
