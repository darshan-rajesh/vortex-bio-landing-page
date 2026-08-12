import React, { useState, useEffect, useRef } from 'react';
import { SectionLabel } from '../components/SectionLabel';
import { BiologicalScaleStoryCanvas } from '../visuals/BiologicalScaleStoryCanvas';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArrowRight } from 'lucide-react';

export const Innovation: React.FC = () => {
  const [currentStage, setCurrentStage] = useState<number>(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const scaleStages = [
    {
      step: '01',
      scale: '10⁻⁹ M',
      title: 'MOLECULAR',
      headline: 'Understanding interactions at the smallest scale.',
      desc: 'Simulating sub-angstrom atomic vibrations and thermodynamic free energy landscapes across binding domains.',
      status: 'ATOMIC MATRIX ACTIVE',
    },
    {
      step: '02',
      scale: '10⁻⁶ M',
      title: 'CELLULAR',
      headline: 'Mapping the behavior of living systems.',
      desc: 'Tracking organelle signaling, membrane receptor clustering, and sub-cellular morphology in real time.',
      status: 'MEMBRANE SIGNAL SYNCED',
    },
    {
      step: '03',
      scale: '10⁻³ M',
      title: 'SYSTEMIC',
      headline: 'Connecting biological signals across scales.',
      desc: 'Integrating multi-cellular organoid networks to predict systemic tissue-level perturbation responses.',
      status: 'MESH NETWORK CONNECTED',
    },
    {
      step: '04',
      scale: '10⁰ M',
      title: 'DISCOVERY',
      headline: 'Turning complexity into measurable insight.',
      desc: 'Synthesizing novel therapeutic leads with optimized bio-availability and zero toxicity profiles.',
      status: 'OPTIMAL CANDIDATE FOUND',
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Scroll progress through pinned section
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (rect.height + windowHeight * 0.5)));
      const calculatedStage = Math.min(3, Math.floor(progress * 4));
      setCurrentStage(calculatedStage);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 md:py-36 bg-white border-t border-zinc-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* SECTION OPENING EDITORIAL HEADLINE */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col items-start space-y-6 max-w-4xl mb-20">
            <SectionLabel number="02" text="The Biological Scale" />
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-zinc-950 tracking-tight leading-[1.02]">
              Life doesn't exist <br />
              <span className="font-normal text-zinc-950">at one scale.</span> <br />
              <span className="font-semibold text-zinc-950">Discovery happens between them.</span>
            </h2>
            <p className="text-zinc-600 text-lg md:text-xl font-normal max-w-2xl leading-relaxed">
              By computing living dynamics continuously from sub-angstrom molecules to systemic organoid pathways, VORTEX BIO eliminates the friction of biological translation.
            </p>
          </div>
        </ScrollReveal>

        {/* ASYMMETRIC PINNED BIOLOGICAL STORYBOARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Dynamic Stage Text Story */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 min-h-[460px]">
            <div className="space-y-6">
              {/* Scientific Stage Badge */}
              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1 rounded-full bg-zinc-950 text-white font-mono text-xs font-bold">
                  {scaleStages[currentStage].step} // {scaleStages[currentStage].title}
                </span>
                <span className="text-xs font-mono text-zinc-500 font-semibold">
                  SCALE: {scaleStages[currentStage].scale}
                </span>
              </div>

              {/* Stage Headline */}
              <h3 className="text-3xl sm:text-4xl font-light text-zinc-950 tracking-tight leading-snug transition-all duration-300">
                {scaleStages[currentStage].headline}
              </h3>

              {/* Stage Description */}
              <p className="text-base text-zinc-600 leading-relaxed font-normal transition-all duration-300">
                {scaleStages[currentStage].desc}
              </p>
            </div>

            {/* Stage Selector Pills */}
            <div className="pt-6 border-t border-zinc-200/80 space-y-3">
              <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold">
                SCALAR PROGRESSION STAGES
              </span>
              <div className="grid grid-cols-2 gap-2">
                {scaleStages.map((stg, idx) => {
                  const isActive = currentStage === idx;
                  return (
                    <button
                      key={stg.step}
                      onClick={() => setCurrentStage(idx)}
                      className={`p-3 rounded-2xl text-left transition-all duration-300 border font-mono text-xs flex items-center justify-between ${
                        isActive
                          ? 'bg-zinc-950 text-white border-zinc-900 shadow-md'
                          : 'bg-zinc-50 text-zinc-700 border-zinc-200/80 hover:border-zinc-400'
                      }`}
                    >
                      <span className="font-bold">{stg.step}. {stg.title}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'opacity-0'}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Biological Transformation Stage Canvas */}
          <div className="lg:col-span-7 relative">
            <ScrollReveal direction="left" delay={0.2} duration={0.8}>
              <div className="relative rounded-[32px] overflow-hidden border border-zinc-200/80 shadow-2xl bg-zinc-950 p-4">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 mb-2 font-mono text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    <span className="text-white font-bold">STATE: {scaleStages[currentStage].title}</span>
                  </div>
                  <span className="text-[10px] bg-zinc-800 text-cyan-300 px-2 py-0.5 rounded border border-zinc-700">
                    {scaleStages[currentStage].status}
                  </span>
                </div>

                {/* Interactive Multi-Stage Canvas */}
                <div className="w-full h-[380px] md:h-[460px]">
                  <BiologicalScaleStoryCanvas stage={currentStage} />
                </div>

                {/* Fine Scientific Coordinate Footer */}
                <div className="pt-3 border-t border-zinc-800/80 px-4 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>RES: 0.8 ÅNGSTRÖM</span>
                  <span>LATENCY: 1.2ms</span>
                  <span className="text-cyan-400">STAGE {currentStage + 1} OF 4</span>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
};
