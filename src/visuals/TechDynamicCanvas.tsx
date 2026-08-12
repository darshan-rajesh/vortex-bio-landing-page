import { useEffect, useRef, useCallback } from 'react';

interface TechDynamicCanvasProps {
  activeId: string;
}

export const TechDynamicCanvas: React.FC<TechDynamicCanvasProps> = ({ activeId }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeIdRef = useRef(activeId);
  const transitionRef = useRef(0);
  const prevIdRef = useRef(activeId);

  useEffect(() => {
    if (activeIdRef.current !== activeId) {
      prevIdRef.current = activeIdRef.current;
      transitionRef.current = 0;
    }
    activeIdRef.current = activeId;
  }, [activeId]);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const drawMolecularStructures = useCallback((ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number, alpha: number) => {
    if (alpha < 0.01) return;
    ctx.globalAlpha = alpha;

    // Central hexagonal molecular ring
    const ringRadius = 80;
    const sides = 6;
    ctx.beginPath();
    for (let i = 0; i <= sides; i++) {
      const angle = (i / sides) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(angle) * ringRadius;
      const y = cy + Math.sin(angle) * ringRadius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(6, 182, 212, ${0.5 * alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Branching bonds from each vertex
    for (let i = 0; i < sides; i++) {
      const angle = (i / sides) * Math.PI * 2 - Math.PI / 2;
      const vx = cx + Math.cos(angle) * ringRadius;
      const vy = cy + Math.sin(angle) * ringRadius;

      // Vertex atom
      ctx.beginPath();
      ctx.arc(vx, vy, 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(6, 182, 212, ${0.7 * alpha})`;
      ctx.fill();

      // Outer branch
      const branchLen = 35 + Math.sin(t * 0.5 + i) * 5;
      const bx = vx + Math.cos(angle) * branchLen;
      const by = vy + Math.sin(angle) * branchLen;

      ctx.beginPath();
      ctx.moveTo(vx, vy);
      ctx.lineTo(bx, by);
      ctx.strokeStyle = `rgba(161, 161, 170, ${0.3 * alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(bx, by, 3, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? `rgba(20, 184, 166, ${0.6 * alpha})` : `rgba(161, 161, 170, ${0.4 * alpha})`;
      ctx.fill();
    }

    // Secondary ring offset
    const ring2R = 45;
    ctx.beginPath();
    for (let i = 0; i <= 5; i++) {
      const angle = (i / 5) * Math.PI * 2 + t * 0.15;
      const x = cx + Math.cos(angle) * ring2R + 20;
      const y = cy + Math.sin(angle) * ring2R - 30;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(161, 161, 170, ${0.25 * alpha})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.globalAlpha = 1;
  }, []);

  const drawProteinInteraction = useCallback((ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number, alpha: number) => {
    if (alpha < 0.01) return;
    ctx.globalAlpha = alpha;

    // Protein helix backbone
    const helixPoints = 50;
    const helixWidth = 60;
    const helixHeight = 200;

    ctx.beginPath();
    for (let i = 0; i < helixPoints; i++) {
      const progress = i / helixPoints;
      const x = cx + Math.sin(progress * Math.PI * 4 + t * 0.3) * helixWidth;
      const y = cy - helixHeight / 2 + progress * helixHeight;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(20, 184, 166, ${0.5 * alpha})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Second helix strand
    ctx.beginPath();
    for (let i = 0; i < helixPoints; i++) {
      const progress = i / helixPoints;
      const x = cx + Math.sin(progress * Math.PI * 4 + t * 0.3 + Math.PI) * helixWidth;
      const y = cy - helixHeight / 2 + progress * helixHeight;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(6, 182, 212, ${0.35 * alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Cross-rungs between helices
    for (let i = 0; i < helixPoints; i += 4) {
      const progress = i / helixPoints;
      const x1 = cx + Math.sin(progress * Math.PI * 4 + t * 0.3) * helixWidth;
      const x2 = cx + Math.sin(progress * Math.PI * 4 + t * 0.3 + Math.PI) * helixWidth;
      const y = cy - helixHeight / 2 + progress * helixHeight;

      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.strokeStyle = `rgba(161, 161, 170, ${0.15 * alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Binding site indicator
    const bindY = cy + Math.sin(t * 0.4) * 20;
    ctx.beginPath();
    ctx.arc(cx + helixWidth + 30, bindY, 12, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(20, 184, 166, ${0.4 * alpha})`;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(cx + helixWidth + 30, bindY, 4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(20, 184, 166, ${0.6 * alpha})`;
    ctx.fill();

    ctx.globalAlpha = 1;
  }, []);

  const drawCellMembrane = useCallback((ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number, alpha: number) => {
    if (alpha < 0.01) return;
    ctx.globalAlpha = alpha;

    // Outer membrane — organic ellipse using bezier
    const memW = 140;
    const memH = 120;

    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const angle = (i / 60) * Math.PI * 2;
      const wobble = Math.sin(angle * 3 + t * 0.4) * 8;
      const x = cx + Math.cos(angle) * (memW + wobble);
      const y = cy + Math.sin(angle) * (memH + wobble * 0.6);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(99, 102, 241, ${0.4 * alpha})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner membrane
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const angle = (i / 60) * Math.PI * 2;
      const wobble = Math.sin(angle * 3 + t * 0.4 + 1) * 5;
      const x = cx + Math.cos(angle) * (memW - 12 + wobble);
      const y = cy + Math.sin(angle) * (memH - 12 + wobble * 0.6);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * alpha})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Internal organelles — small circles
    const organelles = [
      { ox: -40, oy: -20, r: 18 },
      { ox: 30, oy: -35, r: 14 },
      { ox: 50, oy: 25, r: 20 },
      { ox: -30, oy: 40, r: 12 },
      { ox: 0, oy: 5, r: 25 }, // nucleus
    ];

    organelles.forEach((o, i) => {
      const x = cx + o.ox + Math.sin(t * 0.3 + i) * 3;
      const y = cy + o.oy + Math.cos(t * 0.25 + i) * 3;

      ctx.beginPath();
      ctx.arc(x, y, o.r, 0, Math.PI * 2);
      if (i === organelles.length - 1) {
        // Nucleus
        ctx.strokeStyle = `rgba(6, 182, 212, ${0.5 * alpha})`;
        ctx.lineWidth = 2;
      } else {
        ctx.strokeStyle = `rgba(161, 161, 170, ${0.3 * alpha})`;
        ctx.lineWidth = 1;
      }
      ctx.stroke();

      // Dot center
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = i === organelles.length - 1
        ? `rgba(6, 182, 212, ${0.6 * alpha})`
        : `rgba(161, 161, 170, ${0.3 * alpha})`;
      ctx.fill();
    });

    ctx.globalAlpha = 1;
  }, []);

  const drawSignalPatterns = useCallback((ctx: CanvasRenderingContext2D, cx: number, cy: number, w: number, t: number, alpha: number) => {
    if (alpha < 0.01) return;
    ctx.globalAlpha = alpha;

    // Signal waveform
    ctx.beginPath();
    for (let x = 0; x < w; x += 2) {
      const progress = x / w;
      const wave = Math.sin(progress * Math.PI * 6 + t * 0.8) * 40 * Math.sin(progress * Math.PI);
      const noise = Math.sin(progress * 47 + t) * 5;
      const py = cy + wave + noise;
      if (x === 0) ctx.moveTo(x, py);
      else ctx.lineTo(x, py);
    }
    ctx.strokeStyle = `rgba(245, 158, 11, ${0.4 * alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Processed clean signal below
    ctx.beginPath();
    for (let x = 0; x < w; x += 2) {
      const progress = x / w;
      const wave = Math.sin(progress * Math.PI * 6 + t * 0.8) * 25 * Math.sin(progress * Math.PI);
      const py = cy + 70 + wave;
      if (x === 0) ctx.moveTo(x, py);
      else ctx.lineTo(x, py);
    }
    ctx.strokeStyle = `rgba(6, 182, 212, ${0.5 * alpha})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Data extraction points
    for (let i = 0; i < 8; i++) {
      const px = (w / 9) * (i + 1);
      const progress = px / w;
      const wave = Math.sin(progress * Math.PI * 6 + t * 0.8) * 25 * Math.sin(progress * Math.PI);
      const py = cy + 70 + wave;

      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(6, 182, 212, ${0.7 * alpha})`;
      ctx.fill();

      // Vertical dashed line to top signal
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(px, py);
      const topWave = Math.sin(progress * Math.PI * 6 + t * 0.8) * 40 * Math.sin(progress * Math.PI);
      ctx.lineTo(px, cy + topWave + Math.sin(progress * 47 + t) * 5);
      ctx.strokeStyle = `rgba(161, 161, 170, ${0.15 * alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Arrow indicator
    ctx.beginPath();
    ctx.moveTo(cx - 20, cy + 35);
    ctx.lineTo(cx, cy + 45);
    ctx.lineTo(cx + 20, cy + 35);
    ctx.strokeStyle = `rgba(161, 161, 170, ${0.3 * alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.globalAlpha = 1;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let h = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      w = canvas.width = canvas.parentElement.clientWidth;
      h = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    let time = 0;

    const render = () => {
      time += prefersReducedMotion ? 0 : 0.016;
      transitionRef.current = Math.min(1, transitionRef.current + 0.03);

      ctx.clearRect(0, 0, w, h);

      // Clean light background
      ctx.fillStyle = '#fafbfc';
      ctx.fillRect(0, 0, w, h);

      // Very subtle grid
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cx = w / 2;
      const cy = h / 2;
      const currentAlpha = transitionRef.current;

      const currentId = activeIdRef.current;

      switch (currentId) {
        case 'comp-bio':
          drawMolecularStructures(ctx, cx, cy, time, currentAlpha);
          break;
        case 'mol-intel':
          drawProteinInteraction(ctx, cx, cy, time, currentAlpha);
          break;
        case 'cell-img':
          drawCellMembrane(ctx, cx, cy, time, currentAlpha);
          break;
        case 'ai-synth':
          drawSignalPatterns(ctx, cx, cy, w, time, currentAlpha);
          break;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion, drawMolecularStructures, drawProteinInteraction, drawCellMembrane, drawSignalPatterns]);

  return (
    <div className="w-full h-full relative">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
