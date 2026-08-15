import React, { useEffect, useRef } from 'react';

interface DotGridWaveBackgroundProps {
  dotColor?: string;
  waveColor?: string;
  mouseInteraction?: boolean;
}

export const DotGridWaveBackground: React.FC<DotGridWaveBackgroundProps> = ({
  mouseInteraction = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = -1000;
    let mouseY = -1000;
    let isVisible = true;

    // Responsive resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseInteraction) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const spacing = 32; // Grid dot spacing
    let time = 0;

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      time += 0.028;

      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing;
          const y = j * spacing;

          // Traveling 3D wave calculation (dual directional sine + cosine)
          const wave1 = Math.sin(i * 0.18 + time * 1.2 + j * 0.12);
          const wave2 = Math.cos(j * 0.22 - time * 0.9 + i * 0.08);
          const wave = (wave1 + wave2) / 2; // -1 to 1

          // Normalized wave intensity (0 to 1)
          const intensity = Math.max(0, (wave + 1) / 2);

          // Mouse proximity ripple effect
          let mouseFactor = 0;
          if (mouseX > 0 && mouseY > 0) {
            const dx = x - mouseX;
            const dy = y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 180) {
              mouseFactor = (1 - dist / 180) * 1.5;
            }
          }

          const combinedIntensity = Math.min(1.4, intensity + mouseFactor);

          // Dot size scale from 1px to 4.2px
          const baseRadius = 1.1;
          const radius = baseRadius + combinedIntensity * 2.2;

          // Brightness & Alpha
          const alpha = 0.12 + combinedIntensity * 0.55;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);

          if (combinedIntensity > 0.85) {
            // Bright cyber emerald highlight
            ctx.fillStyle = `rgba(134, 239, 172, ${alpha})`;
            ctx.shadowColor = 'rgba(74, 222, 128, 0.7)';
            ctx.shadowBlur = 8;
          } else if (combinedIntensity > 0.45) {
            ctx.fillStyle = `rgba(74, 222, 128, ${alpha})`;
            ctx.shadowBlur = 0;
          } else {
            ctx.fillStyle = `rgba(34, 197, 94, ${alpha})`;
            ctx.shadowBlur = 0;
          }

          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [mouseInteraction]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.85
      }}
    />
  );
};
