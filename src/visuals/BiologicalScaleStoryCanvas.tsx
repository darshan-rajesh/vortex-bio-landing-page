import React, { useEffect, useRef } from 'react';

interface BiologicalScaleStoryCanvasProps {
  stage: number;
}

export const BiologicalScaleStoryCanvas: React.FC<BiologicalScaleStoryCanvasProps> = ({ stage }) => {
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

    let time = 0;

    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Soft container background gradient
      const bgGrad = ctx.createRadialGradient(centerX, centerY, 50, centerX, centerY, width * 0.7);
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(1, '#020617');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Fine grid coordinate overlays
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // STAGE 01: MOLECULAR (Detailed atomic sub-clusters & angular bonds)
      if (stage === 0) {
        const atomCount = 18;
        const radius = 90 + Math.sin(time * 2) * 8;
        ctx.lineWidth = 1.5;

        for (let i = 0; i < atomCount; i++) {
          const angle = (i / atomCount) * Math.PI * 2 + time * 0.5;
          const ax = centerX + Math.cos(angle * 2) * radius;
          const ay = centerY + Math.sin(angle * 3) * (radius * 0.7);

          // Bonds to center
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.lineTo(ax, ay);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
          ctx.stroke();

          // Atoms
          ctx.beginPath();
          ctx.arc(ax, ay, 6 + Math.sin(time + i) * 2, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? '#38ef7d' : '#00f2fe';
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#00f2fe';
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // Center nucleus node
        ctx.beginPath();
        ctx.arc(centerX, centerY, 16, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }

      // STAGE 02: CELLULAR (Membrane envelope expansion & internal organelle dynamics)
      else if (stage === 1) {
        // Outer membrane
        ctx.beginPath();
        ctx.arc(centerX, centerY, 150 + Math.sin(time) * 6, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(56, 239, 125, 0.6)';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Membrane receptor nodes
        const receptors = 12;
        for (let i = 0; i < receptors; i++) {
          const angle = (i / receptors) * Math.PI * 2 + time * 0.3;
          const rx = centerX + Math.cos(angle) * (150 + Math.sin(time + i) * 6);
          const ry = centerY + Math.sin(angle) * (150 + Math.sin(time + i) * 6);

          ctx.beginPath();
          ctx.arc(rx, ry, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#00f2fe';
          ctx.fill();
        }

        // Subcellular inner vesicles
        for (let j = 0; j < 6; j++) {
          const vx = centerX + Math.sin(time * 1.2 + j) * 60;
          const vy = centerY + Math.cos(time * 0.9 + j * 2) * 60;

          ctx.beginPath();
          ctx.arc(vx, vy, 14 + j * 3, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.4 + j * 0.1})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // STAGE 03: SYSTEMIC (Interconnected multi-cellular mesh network)
      else if (stage === 2) {
        const nodes = [
          { x: centerX - 120, y: centerY - 80 },
          { x: centerX + 110, y: centerY - 90 },
          { x: centerX + 130, y: centerY + 90 },
          { x: centerX - 100, y: centerY + 100 },
          { x: centerX, y: centerY },
        ];

        // Connect systemic network
        ctx.lineWidth = 1.5;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
            ctx.stroke();
          }
        }

        // Draw system nodes
        nodes.forEach((n, idx) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 22 + Math.sin(time * 2 + idx) * 3, 0, Math.PI * 2);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#38ef7d';
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        });
      }

      // STAGE 04: DISCOVERY (Harmonic data matrix & structured signal synthesis)
      else if (stage === 3) {
        const cols = 8;
        const rows = 8;
        const spacingX = width / (cols + 1);
        const spacingY = height / (rows + 1);

        for (let r = 1; r <= rows; r++) {
          for (let c = 1; c <= cols; c++) {
            const px = c * spacingX;
            const py = r * spacingY;
            const size = 3 + Math.sin(time * 3 + r * c) * 2;

            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fillStyle = (r + c) % 2 === 0 ? '#00f2fe' : '#38ef7d';
            ctx.shadowBlur = 6;
            ctx.shadowColor = '#00f2fe';
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }

        // Concentric target discovery rings
        ctx.beginPath();
        ctx.arc(centerX, centerY, 110 + Math.sin(time * 2) * 8, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [stage]);

  return (
    <div className="w-full h-full min-h-[380px] md:min-h-[500px] relative rounded-[28px] overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
