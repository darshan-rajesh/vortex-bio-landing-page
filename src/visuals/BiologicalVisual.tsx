import React, { useEffect, useRef } from 'react';

export const BiologicalVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse tracking for ultra-subtle parallax
    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Organic 3D Spheres (Microscopic cell clusters with rich depth)
    interface Sphere {
      x: number;
      y: number;
      z: number;
      radius: number;
      color: string;
      baseX: number;
      baseY: number;
      baseZ: number;
      pulseOffset: number;
    }

    const spheres: Sphere[] = [];
    const count = 35;
    const palette = [
      '#1e1b4b', // deep indigo
      '#0f172a', // dark slate
      '#0369a1', // deep cyan
      '#0d9488', // teal
      '#312e81', // violet
      '#f59e0b', // warm amber highlight
    ];

    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 100 + Math.random() * 160;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      spheres.push({
        x,
        y,
        z,
        baseX: x,
        baseY: y,
        baseZ: z,
        radius: 12 + Math.random() * 28,
        color: palette[Math.floor(Math.random() * palette.length)],
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    let angleX = 0;
    let angleY = 0;
    let time = 0;

    const render = () => {
      // Extremely slow ambient time & mouse easing step
      time += 0.0005;
      mouse.x += (mouse.targetX - mouse.x) * 0.005;
      mouse.y += (mouse.targetY - mouse.y) * 0.005;

      ctx.clearRect(0, 0, width, height);

      // Deep dark scientific container gradient background
      const bgGradient = ctx.createLinearGradient(0, 0, width, height);
      bgGradient.addColorStop(0, '#090d16');
      bgGradient.addColorStop(0.5, '#0f172a');
      bgGradient.addColorStop(1, '#0284c7');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      const mouseOffX = (mouse.x - centerX) * 0.00003;
      const mouseOffY = (mouse.y - centerY) * 0.00003;

      // Ultra slow rotational drift (barely perceptible movement)
      angleX += 0.0001 + mouseOffY;
      angleY += 0.00015 + mouseOffX;

      // Project & transform spheres
      const projected = spheres.map((s) => {
        // Barely perceptible pulse
        const currentRadius = s.radius + Math.sin(time * 0.3 + s.pulseOffset) * 0.8;

        let x1 = s.baseX * Math.cos(angleY) - s.baseZ * Math.sin(angleY);
        let z1 = s.baseZ * Math.cos(angleY) + s.baseX * Math.sin(angleY);

        let y2 = s.baseY * Math.cos(angleX) - z1 * Math.sin(angleX);
        let z2 = z1 * Math.cos(angleX) + s.baseY * Math.sin(angleX);

        const perspective = 500;
        const scale = perspective / (perspective + z2);
        const px = centerX + x1 * scale;
        const py = centerY + y2 * scale;

        return {
          ...s,
          px,
          py,
          scale,
          z2,
          currentRadius,
        };
      });

      // Sort by Z for realistic depth
      projected.sort((a, b) => b.z2 - a.z2);

      // Render organic connectors / protein strands
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.4 * Math.min(a.scale, b.scale);
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1.5 * Math.min(a.scale, b.scale);
            ctx.stroke();
          }
        }
      }

      // Render realistic shaded organic spheres
      projected.forEach((s) => {
        const r = Math.max(2, s.currentRadius * s.scale);

        // Soft depth blur based on Z
        const blur = Math.abs(s.z2) > 120 ? 4 : 0;
        if (blur > 0) ctx.filter = `blur(${blur}px)`;

        ctx.beginPath();
        ctx.arc(s.px, s.py, r, 0, Math.PI * 2);

        // 3D Spherical Highlight Gradient
        const grad = ctx.createRadialGradient(
          s.px - r * 0.35,
          s.py - r * 0.35,
          r * 0.1,
          s.px,
          s.py,
          r
        );
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.3, s.color);
        grad.addColorStop(1, '#020617');

        ctx.fillStyle = grad;
        ctx.shadowBlur = 16 * s.scale;
        ctx.shadowColor = s.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.filter = 'none';
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="w-full h-full min-h-[440px] md:min-h-[540px] relative rounded-[28px] overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
