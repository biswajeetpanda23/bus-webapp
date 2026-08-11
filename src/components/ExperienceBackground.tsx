import React, { useEffect, useRef } from 'react';
import { Season } from '../types';

interface ExperienceBackgroundProps {
  isWindowOpen: boolean;
  season: Season;
  isEngineRunning: boolean;
  bhubaneswarLandmarkName: string;
}

export const ExperienceBackground: React.FC<ExperienceBackgroundProps> = ({
  isWindowOpen,
  season,
  isEngineRunning,
  bhubaneswarLandmarkName,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Dynamic Weather & Season Canvas Effects (Rain, Winter Mist, Summer Sunlight particles)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Initialize seasonal particles
    const rainDrops: Array<{ x: number; y: number; length: number; speed: number; opacity: number }> = [];
    const mistParticles: Array<{ x: number; y: number; radius: number; vx: number; opacity: number }> = [];
    const sunRays: Array<{ x: number; y: number; speed: number; opacity: number; size: number }> = [];

    if (season === 'rain') {
      for (let i = 0; i < 110; i++) {
        rainDrops.push({
          x: Math.random() * width,
          y: Math.random() * height,
          length: Math.random() * 22 + 10,
          speed: Math.random() * 14 + 10,
          opacity: Math.random() * 0.45 + 0.15,
        });
      }
    } else if (season === 'winter') {
      // Winter Fog & Mist floating across Bhubaneswar highway
      for (let i = 0; i < 45; i++) {
        mistParticles.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.7,
          radius: Math.random() * 60 + 30,
          vx: Math.random() * 0.6 + 0.2,
          opacity: Math.random() * 0.15 + 0.05,
        });
      }
    } else if (season === 'summer') {
      // Summer Golden Sun Rays & Dust motes
      for (let i = 0; i < 35; i++) {
        sunRays.push({
          x: Math.random() * width,
          y: Math.random() * height,
          speed: Math.random() * 0.4 + 0.1,
          opacity: Math.random() * 0.3 + 0.1,
          size: Math.random() * 3 + 1,
        });
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (season === 'rain') {
        ctx.lineWidth = 1.3;
        ctx.lineCap = 'round';
        rainDrops.forEach((drop) => {
          ctx.strokeStyle = `rgba(180, 215, 255, ${drop.opacity})`;
          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - 3, drop.y + drop.length);
          ctx.stroke();

          drop.y += drop.speed;
          drop.x -= 0.6;

          if (drop.y > height) {
            drop.y = -20;
            drop.x = Math.random() * width;
          }
        });
      } else if (season === 'winter') {
        // Render winter fog mist
        mistParticles.forEach((p) => {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(210, 240, 255, ${p.opacity})`);
          grad.addColorStop(1, 'rgba(210, 240, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();

          p.x += p.vx;
          if (p.x - p.radius > width) {
            p.x = -p.radius;
            p.y = Math.random() * height * 0.7;
          }
        });
      } else if (season === 'summer') {
        // Render summer golden dust motes & heat shimmer
        sunRays.forEach((ray) => {
          ctx.fillStyle = `rgba(255, 215, 120, ${ray.opacity})`;
          ctx.beginPath();
          ctx.arc(ray.x, ray.y, ray.size, 0, Math.PI * 2);
          ctx.fill();

          ray.y -= ray.speed;
          if (ray.y < 0) {
            ray.y = height + 10;
            ray.x = Math.random() * width;
          }
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [season]);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden z-0 select-none bg-black">
      {/* 1. PRIMARY BUS INTERIOR & HIGHWAY STREET CANVAS */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out ${
          isEngineRunning ? 'animate-bus-motion' : ''
        } ${isWindowOpen ? 'scale-105 filter brightness-110' : 'scale-100'}`}
        style={{
          backgroundImage: `url('/images/odia-bus-interior.jpg')`,
        }}
      >
        {/* Fallback visual gradient if image is loading */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-900/60 to-black/80 -z-10" />
      </div>

      {/* 2. SEASON-SPECIFIC ATMOSPHERIC OVERLAYS */}
      {/* SUMMER MODE: Hot Golden Daylight & Lens Flare */}
      {season === 'summer' && (
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/20 via-amber-500/10 to-orange-400/25 pointer-events-none transition-all duration-700">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-amber-400/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-amber-500/20 to-transparent pointer-events-none" />
        </div>
      )}

      {/* WINTER MODE: Cool Icy Blue Mist & Fog */}
      {season === 'winter' && (
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/40 via-sky-900/15 to-slate-950/60 pointer-events-none transition-all duration-700">
          <div className="absolute inset-x-0 top-0 h-1/2 bg-cyan-200/10 backdrop-blur-[2px]" />
          <div className="absolute bottom-1/3 left-0 right-0 h-32 bg-cyan-100/10 blur-xl" />
        </div>
      )}

      {/* RAIN MODE: Dark Stormy Skies & Wet Windshield */}
      {season === 'rain' && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-blue-950/30 to-black/80 pointer-events-none transition-all duration-700">
          <div className="absolute inset-0 backdrop-blur-[1.5px] bg-slate-950/20" />
        </div>
      )}

      {/* CLEAR / SPRING MODE: Vibrant Sky */}
      {season === 'clear' && (
        <div className="absolute inset-0 bg-gradient-to-b from-sky-900/20 via-transparent to-black/60 pointer-events-none transition-all duration-700" />
      )}

      {/* 3. DYNAMIC SEASON PARTICLES CANVAS */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-10"
      />

      {/* 4. BHUBANESWAR STREET VIEW HUD & LED BUS ROUTE MATRIX */}
      <div className="absolute top-3 right-4 z-20 hidden md:flex items-center gap-2 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-500/40 shadow-xl text-xs font-mono font-bold text-amber-300">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>📍 ରାଜଧାନୀ ଭୁବନେଶ୍ୱର: {bhubaneswarLandmarkName}</span>
      </div>

      {/* 5. CINEMATIC DARK OVERLAY LAYERS */}
      {/* Top vignetting */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black/90 pointer-events-none z-15" />

      {/* Bottom heavy dark gradient for floating music player */}
      <div className="absolute bottom-0 left-0 right-0 h-[60vh] bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none z-15" />

      {/* Side vignette */}
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.85)] pointer-events-none z-15" />

      {/* Window Open Windlines Overlay */}
      {isWindowOpen && (
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/10 via-transparent to-cyan-900/10 animate-pulse pointer-events-none opacity-60 z-15" />
      )}
    </div>
  );
};

