import React, { useEffect, useRef, useState } from "react";

interface StardustParticle {
  id: number;
  x: number; // percentage
  y: number; // percentage
  z: number; // perspective depth factor (0.5 to 2.0)
  size: number;
  speed: number;
}

export default function Background3D() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const springPosRef = useRef({ x: 0, y: 0 }); // Smooth interpolated values
  const velocityRef = useRef({ x: 0, y: 0 });
  const [particles, setParticles] = useState<StardustParticle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Physics constants provided by prompt: stiffness 50, damping 20
  const STIFFNESS = 50;
  const DAMPING = 20;

  // Generate emerald stardust particles
  useEffect(() => {
    const freshParticles: StardustParticle[] = Array.from({ length: 45 }).map((_, idx) => ({
      id: idx,
      x: Math.random() * 100,
      y: Math.random() * 100,
      z: 0.4 + Math.random() * 1.6, // depth scaling factor
      size: 1 + Math.random() * 2.5,
      speed: 0.04 + Math.random() * 0.12,
    }));
    setParticles(freshParticles);
  }, []);

  // Tracking mouse movement normalised from -1 to 1
  useEffect(() => {
    const handleMouseMove = (e: any) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const normalizedX = (e.clientX / width) * 2 - 1;
      const normalizedY = (e.clientY / height) * 2 - 1;
      setMousePos({ x: normalizedX, y: normalizedY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Spring solver: stiffness: 50, damping: 20
  useEffect(() => {
    let animationId: number;
    let lastTime = performance.now();

    const updateInertia = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1); // Clamp to prevent explosions
      lastTime = time;

      // Target position
      const tx = mousePos.x * 25; // 25px offset range
      const ty = mousePos.y * 25;

      // Current values
      let sx = springPosRef.current.x;
      let sy = springPosRef.current.y;
      let vx = velocityRef.current.x;
      let vy = velocityRef.current.y;

      // Hooke's Law: F = -k * x - c * v
      const fx = -STIFFNESS * (sx - tx) - DAMPING * vx;
      const fy = -STIFFNESS * (sy - ty) - DAMPING * vy;

      // Update velocities
      vx += fx * dt;
      vy += fy * dt;

      // Update positions
      sx += vx * dt;
      sy += vy * dt;

      // Store back
      springPosRef.current = { x: sx, y: sy };
      velocityRef.current = { x: vx, y: vy };

      // Apply style transform (3D Matrix Shift)
      if (containerRef.current) {
        containerRef.current.style.transform = `
          perspective(1000px) 
          rotateX(${62 + sy * 0.15}deg) 
          rotateZ(${sx * 0.1}deg) 
          translate3d(${sx * 0.8}px, ${sy * 0.8}px, 0px)
        `;
      }

      animationId = requestAnimationFrame(updateInertia);
    };

    animationId = requestAnimationFrame(updateInertia);
    return () => cancelAnimationFrame(animationId);
  }, [mousePos]);

  // Periodic slow drift of forest stardust
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prevParticles) =>
        prevParticles.map((p) => {
          let nextY = p.y - p.speed;
          if (nextY < -10) {
            nextY = 110; // reset to bottom
          }
          return { ...p, y: nextY };
        })
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#090a10] overflow-hidden select-none pointer-events-none z-0">
      {/* Subtle premium organic light gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.06),transparent_60%)]" />

      {/* Floating Slate Mist with Z-Axis Depth Mapping */}
      <div className="absolute inset-0">
        {particles.map((p) => {
          // Map mouse shifting directly onto depth factor z index of particles
          const xShift = mousePos.x * p.z * 15;
          const yShift = mousePos.y * p.z * 15;

          return (
            <div
              key={p.id}
              className="absolute rounded-full bg-slate-500/30"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${Math.max(1, p.size * 0.7)}px`,
                height: `${Math.max(1, p.size * 0.7)}px`,
                transform: `translate3d(${xShift}px, ${yShift}px, 0px)`,
                opacity: Math.max(0.1, (2.0 - p.z) * 0.25),
                transition: "transform 0.15s ease-out",
              }}
            />
          );
        })}
      </div>

      {/* Ambient Depth Gradients with deep premium slate tones */}
      <div className="absolute bottom-0 left-0 right-0 h-[60vh] bg-gradient-to-t from-[#090a10] via-[#090a10]/95 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-[30vh] bg-gradient-to-b from-[#090a10] to-transparent" />
    </div>
  );
}
