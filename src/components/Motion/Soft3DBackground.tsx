import React, { useEffect, useRef } from 'react';

interface Soft3DBackgroundProps {
  variant?: 'sage' | 'ivory' | 'stone';
  intensity?: number;
}

/**
 * Lightweight animated 3D liver-cell hexagon lattice + drifting shear-wave lines.
 * Used behind exactly three sections on the homepage.
 */
export const Soft3DBackground: React.FC<Soft3DBackgroundProps> = ({
  variant = 'sage',
  intensity = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let mx = 0.5;
    let my = 0.5;
    let scrollShift = 0;

    const palette =
      variant === 'sage'
        ? { hex: '41, 72, 61', wave: '214, 154, 88', fill: '41, 72, 61' }
        : variant === 'stone'
          ? { hex: '41, 72, 61', wave: '182, 123, 58', fill: '233, 226, 213' }
          : { hex: '115, 134, 110', wave: '214, 154, 88', fill: '201, 212, 192' };

    const cells: { x: number; y: number; r: number; z: number; phase: number; speed: number }[] = [];
    for (let i = 0; i < 18; i++) {
      cells.push({
        x: ((i * 197) % 100) / 100,
        y: ((i * 131) % 100) / 100,
        r: 26 + ((i * 19) % 44),
        z: 0.35 + ((i * 23) % 65) / 100,
        phase: i * 0.85,
        speed: 0.25 + (i % 5) * 0.09,
      });
    }

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawHex = (cx: number, cy: number, radius: number, rot: number, alpha: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = rot + (Math.PI / 3) * i;
        const px = cx + radius * Math.cos(angle);
        const py = cy + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = `rgba(${palette.fill}, ${alpha * 0.35})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${palette.hex}, ${alpha})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    };

    const render = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Soft drifting wave lines (acoustic elastography motif)
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const baseY = height * (0.28 + w * 0.22) + (my - 0.5) * 26 * (w + 1) * 0.35;
        for (let x = -20; x <= width + 20; x += 28) {
          const y =
            baseY +
            Math.sin(x * 0.0042 + t * (0.35 + w * 0.08) + w * 1.4 + scrollShift * 0.003) * (18 + w * 7) +
            Math.cos(x * 0.0018 - t * 0.25) * 10;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${palette.wave}, ${(0.18 - w * 0.04) * intensity})`;
        ctx.lineWidth = 1.35;
        ctx.stroke();
      }

      // Soft 3D liver-cell lobule hexagons
      for (const c of cells) {
        const driftY = Math.sin(t * c.speed + c.phase) * 16 * c.z;
        const driftX = Math.cos(t * c.speed * 0.8 + c.phase) * 12 * c.z;
        const parX = (mx - 0.5) * 44 * c.z;
        const parY = (my - 0.5) * 32 * c.z - (scrollShift * 0.06 * c.z) % (height * 0.4);
        const cx = c.x * width + driftX + parX;
        const cy = c.y * height + driftY + parY;
        const rot = c.phase + (reduced ? 0 : t * 0.06 * c.z);
        drawHex(cx, cy, c.r * (0.85 + c.z * 0.35), rot, (0.08 + c.z * 0.14) * intensity);
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onPointer = (e: PointerEvent) => {
      if (reduced) return;
      mx = e.clientX / Math.max(1, window.innerWidth);
      my = e.clientY / Math.max(1, window.innerHeight);
    };
    const onScroll = () => {
      scrollShift = window.scrollY;
    };

    resize();
    render(0);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [variant, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
