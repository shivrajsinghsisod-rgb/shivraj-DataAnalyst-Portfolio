import React, { useEffect, useRef } from 'react';

function createGlowSprite(color: string, size = 24): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sCtx = sprite.getContext('2d');
  if (!sCtx) return sprite;

  const half = size / 2;
  const grad = sCtx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, color);
  grad.addColorStop(0.35, color);
  grad.addColorStop(1, 'rgba(0,0,0,0)');

  sCtx.fillStyle = grad;
  sCtx.beginPath();
  sCtx.arc(half, half, half, 0, Math.PI * 2);
  sCtx.fill();
  return sprite;
}

export const BackgroundParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const sprites = [
      createGlowSprite('rgba(6, 182, 212, 0.9)', 22),
      createGlowSprite('rgba(168, 85, 247, 0.85)', 22),
      createGlowSprite('rgba(20, 184, 166, 0.85)', 20),
    ];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    const particleCount = Math.min(Math.floor(width / 42), 32);
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 10 + 10,
      spriteIndex: i % sprites.length,
      alpha: Math.random() * 0.45 + 0.18,
      speedX: (Math.random() - 0.5) * 0.35,
      speedY: (Math.random() - 0.5) * 0.35,
    }));

    const drawLines = width >= 768;
    const maxDistSq = 125 * 125;

    const render = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < -20) p.x = width + 20;
        else if (p.x > width + 20) p.x = -20;

        if (p.y < -20) p.y = height + 20;
        else if (p.y > height + 20) p.y = -20;

        ctx.globalAlpha = p.alpha;
        ctx.drawImage(sprites[p.spriteIndex], p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }

      if (drawLines) {
        ctx.lineWidth = 0.7;
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.14)';
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxDistSq) {
              ctx.globalAlpha = (1 - distSq / maxDistSq) * 0.35;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70" />

      {/* GPU-friendly Aurora Ambient Glows */}
      <div
        className="absolute -top-24 left-[12%] w-[420px] h-[420px] rounded-full animate-aurora-drift opacity-75 dark:opacity-100"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.16) 0%, rgba(6,182,212,0) 70%)',
        }}
      />
      <div
        className="absolute top-[48%] right-[8%] w-[440px] h-[440px] rounded-full animate-aurora-drift opacity-70 dark:opacity-100"
        style={{
          animationDelay: '-5s',
          background: 'radial-gradient(circle, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0) 70%)',
        }}
      />
      <div
        className="absolute -bottom-24 left-[32%] w-[380px] h-[380px] rounded-full opacity-70 dark:opacity-100"
        style={{
          background: 'radial-gradient(circle, rgba(20,184,166,0.14) 0%, rgba(20,184,166,0) 70%)',
        }}
      />

      {/* Fast Sprite-Based Canvas Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
