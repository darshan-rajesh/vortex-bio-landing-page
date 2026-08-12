import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '../components/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

interface StageInfo {
  step: string;
  title: string;
  subtitle: string;
  scale: string;
}

const stages: StageInfo[] = [
  { step: '01', title: 'MOLECULE', subtitle: 'Sub-angstrom atomic modeling', scale: '10⁻⁹ m' },
  { step: '02', title: 'CELL', subtitle: 'Organelle dynamics & membrane signaling', scale: '10⁻⁶ m' },
  { step: '03', title: 'SYSTEM', subtitle: 'Multi-cellular pathway integration', scale: '10⁻³ m' },
  { step: '04', title: 'DISCOVERY', subtitle: 'Validated therapeutic candidates', scale: '10⁰ m' },
];

export const ScientificJourney: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const [currentStage, setCurrentStage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // GSAP ScrollTrigger pinning (desktop only)
  useEffect(() => {
    if (prefersReducedMotion || isMobile) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '+=300%',
      pin: true,
      scrub: 0.8,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const stage = Math.min(3, Math.floor(self.progress * 4));
        setCurrentStage(stage);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [prefersReducedMotion, isMobile]);

  // Mobile: scroll-based stage detection (no pinning)
  useEffect(() => {
    if (!isMobile || prefersReducedMotion) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (rect.height + vh * 0.5)));
      progressRef.current = progress;
      setCurrentStage(Math.min(3, Math.floor(progress * 4)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile, prefersReducedMotion]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = 0;
    let h = 0;
    let time = 0;

    const resize = () => {
      if (!canvas.parentElement) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.parentElement.clientWidth;
      h = canvas.parentElement.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    // Particle system for continuous morphing
    interface Particle {
      baseX: number;
      baseY: number;
      x: number;
      y: number;
      size: number;
      phase: number;
    }

    const particles: Particle[] = [];
    const count = 80;
    for (let i = 0; i < count; i++) {
      particles.push({
        baseX: Math.random(),
        baseY: Math.random(),
        x: 0,
        y: 0,
        size: 1.5 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const render = () => {
      if (!ctx || w === 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      time += prefersReducedMotion ? 0 : 0.008;
      const progress = progressRef.current;
      const cx = w / 2;
      const cy = h / 2;

      // Reset transform for each frame
      ctx.setTransform(Math.min(window.devicePixelRatio || 1, 2), 0, 0, Math.min(window.devicePixelRatio || 1, 2), 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Background
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, w, h);

      // Subtle radial glow at center
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.6);
      grad.addColorStop(0, 'rgba(6, 182, 212, 0.04)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Draw particles that morph through stages
      particles.forEach((p) => {
        // Stage 0: Molecule — tight cluster
        const mol_x = cx + Math.cos(p.phase * 3 + time) * 60;
        const mol_y = cy + Math.sin(p.phase * 4 + time) * 50;

        // Stage 1: Cell — circular membrane
        const cellAngle = p.baseX * Math.PI * 2;
        const cellR = 100 + Math.sin(p.phase + time) * 15;
        const cell_x = cx + Math.cos(cellAngle + time * 0.2) * cellR * (0.5 + p.baseY * 0.5);
        const cell_y = cy + Math.sin(cellAngle + time * 0.2) * cellR * (0.5 + p.baseY * 0.5);

        // Stage 2: System — scattered network
        const sys_x = cx + (p.baseX - 0.5) * w * 0.5 + Math.sin(time + p.phase) * 10;
        const sys_y = cy + (p.baseY - 0.5) * h * 0.4 + Math.cos(time + p.phase) * 10;

        // Stage 3: Discovery — organized grid
        const cols = 10;
        const idx = Math.floor(p.baseX * count) % count;
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const gridSpX = w * 0.6 / cols;
        const gridSpY = h * 0.5 / Math.ceil(count / cols);
        const disc_x = cx - w * 0.3 + col * gridSpX + gridSpX / 2;
        const disc_y = cy - h * 0.2 + row * gridSpY + gridSpY / 2;

        // Interpolate based on progress
        let targetX: number, targetY: number;
        if (progress < 0.25) {
          const t = progress / 0.25;
          targetX = mol_x + (cell_x - mol_x) * t;
          targetY = mol_y + (cell_y - mol_y) * t;
        } else if (progress < 0.5) {
          const t = (progress - 0.25) / 0.25;
          targetX = cell_x + (sys_x - cell_x) * t;
          targetY = cell_y + (sys_y - cell_y) * t;
        } else if (progress < 0.75) {
          const t = (progress - 0.5) / 0.25;
          targetX = sys_x + (disc_x - sys_x) * t;
          targetY = sys_y + (disc_y - sys_y) * t;
        } else {
          targetX = disc_x;
          targetY = disc_y;
        }

        // Smooth easing
        p.x += (targetX - p.x) * 0.08;
        p.y += (targetY - p.y) * 0.08;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        // Color shifts through stages
        const stageColors = [
          'rgba(6, 182, 212, 0.7)',   // cyan for molecule
          'rgba(99, 102, 241, 0.6)',  // indigo for cell
          'rgba(20, 184, 166, 0.6)', // teal for system
          'rgba(6, 182, 212, 0.8)',   // cyan for discovery
        ];
        const cIdx = Math.min(3, Math.floor(progress * 4));
        ctx.fillStyle = stageColors[cIdx];
        ctx.fill();
      });

      // Draw connections between nearby particles (system stage emphasis)
      if (progress > 0.3 && progress < 0.8) {
        const connectionAlpha = progress < 0.5
          ? (progress - 0.3) / 0.2
          : 1 - (progress - 0.5) / 0.3;

        ctx.lineWidth = 0.5;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < Math.min(i + 8, particles.length); j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 80) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(161, 161, 170, ${(1 - dist / 80) * 0.2 * connectionAlpha})`;
              ctx.stroke();
            }
          }
        }
      }

      // Stage-specific structural elements
      if (progress < 0.3) {
        // Molecule: central ring
        const ringAlpha = 1 - progress / 0.3;
        ctx.beginPath();
        for (let i = 0; i <= 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const rx = cx + Math.cos(a) * 40;
          const ry = cy + Math.sin(a) * 40;
          if (i === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.strokeStyle = `rgba(6, 182, 212, ${0.3 * ringAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      if (progress > 0.15 && progress < 0.55) {
        // Cell: membrane outline
        const cellAlpha = progress < 0.25
          ? (progress - 0.15) / 0.1
          : progress > 0.45
            ? 1 - (progress - 0.45) / 0.1
            : 1;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const a = (i / 60) * Math.PI * 2;
          const wobble = Math.sin(a * 3 + time * 0.5) * 8;
          const rx = cx + Math.cos(a) * (110 + wobble);
          const ry = cy + Math.sin(a) * (90 + wobble * 0.7);
          if (i === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(99, 102, 241, ${0.25 * cellAlpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      if (progress > 0.7) {
        // Discovery: concentric target rings
        const discAlpha = (progress - 0.7) / 0.3;
        [60, 100, 140].forEach((r) => {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(6, 182, 212, ${0.1 * discAlpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative bg-zinc-950 overflow-hidden"
      style={{ minHeight: isMobile ? 'auto' : '100vh' }}
    >
      <div className={`relative z-10 ${isMobile ? 'py-24' : 'h-screen flex flex-col'}`}>

        {/* TOP HEADER */}
        <div className={`px-6 md:px-12 max-w-7xl mx-auto w-full ${isMobile ? 'mb-12' : 'pt-16 pb-8'}`}>
          <div className="flex flex-col items-start space-y-5 max-w-3xl">
            <SectionLabel number="04" text="Scientific Journey" dark />
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight leading-[1.05]">
              From molecule <br />
              <span className="font-semibold text-white">to discovery.</span>
            </h2>
          </div>
        </div>

        {/* MAIN CONTENT: Canvas + Stage Info */}
        <div className={`flex-1 relative px-6 md:px-12 max-w-7xl mx-auto w-full ${
          isMobile ? '' : 'flex items-center gap-12'
        }`}>
          {/* Canvas */}
          <div className={`relative ${isMobile ? 'w-full aspect-square max-h-[400px] mb-8' : 'flex-1 h-[60vh] max-h-[500px]'} rounded-[24px] overflow-hidden border border-zinc-800/60`}>
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Scale indicator overlay */}
            <div className="absolute top-4 left-4 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
              Scale: {stages[currentStage].scale}
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                Live Transformation
              </span>
            </div>
          </div>

          {/* Stage Info Panel */}
          <div className={`${isMobile ? 'w-full' : 'w-72 shrink-0'}`}>
            <div className={`space-y-1 ${isMobile ? 'grid grid-cols-2 gap-3' : ''}`}>
              {stages.map((stage, idx) => {
                const isActive = currentStage === idx;
                const isPast = idx < currentStage;
                return (
                  <div
                    key={stage.step}
                    className={`py-4 px-4 rounded-xl transition-all duration-500 ${
                      isMobile ? '' : ''
                    } ${
                      isActive
                        ? 'bg-zinc-900 border border-zinc-700/60'
                        : 'border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${
                        isActive ? 'bg-cyan-400' : isPast ? 'bg-zinc-600' : 'bg-zinc-800'
                      }`} />
                      <span className={`text-xs font-mono font-bold tracking-wider transition-colors duration-500 ${
                        isActive ? 'text-white' : 'text-zinc-600'
                      }`}>
                        {stage.step}
                      </span>
                    </div>
                    <h3 className={`text-sm font-bold tracking-tight transition-colors duration-500 ml-5 ${
                      isActive ? 'text-white' : 'text-zinc-600'
                    }`}>
                      {stage.title}
                    </h3>
                    {isActive && (
                      <p className="text-xs text-zinc-400 mt-1 ml-5 leading-relaxed">
                        {stage.subtitle}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Progress indicator */}
            {!isMobile && (
              <div className="mt-6 px-4">
                <div className="w-full h-px bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-500/60 transition-all duration-300"
                    style={{ width: `${progressRef.current * 100}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-[9px] font-mono text-zinc-600 uppercase">
                  <span>Molecule</span>
                  <span>Discovery</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SCROLL HINT (desktop only) */}
        {!isMobile && (
          <div className="px-6 md:px-12 pb-8 pt-4 max-w-7xl mx-auto w-full">
            <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
              Scroll to explore the biological scale ↓
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
