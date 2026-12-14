import { useEffect, useRef, useState } from 'react';

interface CinemaBackdropProps {
  posterSrc: string;
  posterAlt: string;
  videoSrc?: string;
  scrimClassName?: string;
  objectPosition?: string;
}

/**
 * Renders a cinematic hero backdrop with graceful video support (desktop only when provided)
 * paired with a GPU-composited Ken Burns fallback image and subtle volumetric light motes.
 */
export function CinemaBackdrop({
  posterSrc,
  posterAlt,
  videoSrc,
  scrimClassName = 'bg-gradient-to-t from-black/80 via-black/45 to-black/35',
  objectPosition = 'center center',
}: CinemaBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imgError, setImgError] = useState(false);
  const [allowVideo, setAllowVideo] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = window.matchMedia('(min-width: 768px)').matches;
    setAllowVideo(Boolean(videoSrc) && desktop && !reduced);

    if (reduced || !desktop || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 18 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.06 - Math.random() * 0.16,
      alpha: 0.08 + Math.random() * 0.18,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 240, 232, ${p.alpha})`;
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [videoSrc]);

  return (
    <div className="absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {allowVideo && videoSrc ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={posterSrc}
          className="w-full h-full object-cover"
          style={{ objectPosition }}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : !imgError ? (
        <img
          src={posterSrc}
          alt={posterAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover av-kenburns"
          style={{ objectPosition }}
        />
      ) : (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(circle at 25% 25%, rgba(166,107,69,0.28), transparent 55%), linear-gradient(135deg, #171513 0%, #2B241E 100%)',
          }}
        />
      )}

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-70"
      />
      <div className={`absolute inset-0 ${scrimClassName}`} />
    </div>
  );
}
