import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

export const FinalCTA: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Subtle floating particle texture
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = 0;
    let h = 0;

    const resize = () => {
      if (!canvas.parentElement) return;
      w = canvas.width = canvas.parentElement.clientWidth;
      h = canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Dot {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }

    const dots: Dot[] = [];
    for (let i = 0; i < 40; i++) {
      dots.push({
        x: Math.random() * 2000,
        y: Math.random() * 1000,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.1,
        size: 1 + Math.random() * 1.5,
      });
    }

    const render = () => {
      if (!ctx || w === 0) {
        animId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, w, h);

      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(161, 161, 170, 0.15)';
        ctx.fill();
      });

      // Faint connections
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(161, 161, 170, ${(1 - dist / 120) * 0.06})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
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
    <section id="contact" className="py-32 md:py-44 bg-[#fafbfc] relative overflow-hidden">
      {/* Particle texture canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-zinc-950 tracking-tight leading-[1.02] mb-8">
            Decode what biology <br />
            <span className="font-semibold text-zinc-950">has yet to reveal.</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <p className="text-zinc-500 text-base md:text-lg max-w-lg mx-auto mb-12 leading-relaxed font-normal">
            We work with research teams and pharmaceutical partners to transform biological complexity into therapeutic insight.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.25}>
          <a
            href="#"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-zinc-950 text-white font-medium text-sm hover:bg-zinc-800 transition-all shadow-sm group"
          >
            <span>START A PROJECT</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};
