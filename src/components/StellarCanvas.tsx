import React, { useEffect, useRef } from "react";
import { FanfareNote, stellarAudio } from "../audio/stellarAudio";

interface Star {
  x: number;
  y: number;
  z: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  hue: "cyan" | "gold" | "white";
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
  label?: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface StellarCanvasProps {
  isDark: boolean;
  disabled: boolean;
}

export const StellarCanvas: React.FC<StellarCanvasProps> = ({
  isDark,
  disabled,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.35,
    active: false,
  });
  const ripplesRef = useRef<Ripple[]>([]);

  useEffect(() => {
    const unsub = stellarAudio.onNotePulse((note: FanfareNote, intensity: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const cx = w * 0.68;
      const cy = Math.min(h * 0.34, 340);

      const palette: Record<string, string> = {
        do1: "120, 216, 223", // cyan
        sol: "228, 189, 122", // gold
        do2: "165, 243, 252", // bright ice-cyan
        chord: "251, 191, 36", // warm amber bloom
      };

      ripplesRef.current.push({
        x: cx,
        y: cy,
        radius: 18,
        maxRadius: Math.max(w, h) * 0.95,
        alpha: 0.55 * intensity,
        color: palette[note || "do1"] || "120, 216, 223",
      });
    });

    return unsub;
  }, []);

  useEffect(() => {
    if (disabled) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Generate deterministic-feeling stratified deep-space starfield
    const starCount = width < 640 ? 75 : 145;
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => {
      const r = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.25 + Math.random() * 0.95,
        radius: i % 11 === 0 ? 1.85 : 0.65 + Math.random() * 1.1,
        baseAlpha: 0.25 + Math.random() * 0.65,
        twinkleSpeed: 0.6 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        hue: r < 0.22 ? "cyan" : r < 0.36 ? "gold" : "white",
      };
    });

    const shootingStars: ShootingStar[] = [];
    let nextMeteorAt = performance.now() + 3500;

    const onMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    const draw = (time: number) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, width, height);

      const audioEnergy = stellarAudio.getFrequencyEnergy();
      const scrollY = window.scrollY || 0;

      // 1) Delicate khronon orbital geodesic arcs in top-right sky
      const orbitCx = width * 0.78;
      const orbitCy = Math.max(120, 290 - scrollY * 0.12);
      const orbitRadii = [140, 220, 320, 440];
      orbitRadii.forEach((baseR, idx) => {
        const pulseR = baseR + audioEnergy * (16 + idx * 5);
        ctx.beginPath();
        ctx.arc(orbitCx, orbitCy, pulseR, 0, Math.PI * 2);
        const strokeAlpha = isDark
          ? 0.055 + audioEnergy * 0.08
          : 0.06 + audioEnergy * 0.05;
        ctx.strokeStyle = isDark
          ? idx % 2 === 0
            ? `rgba(120, 216, 223, ${strokeAlpha})`
            : `rgba(228, 189, 122, ${strokeAlpha * 0.85})`
          : `rgba(14, 116, 144, ${strokeAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Slow orbiting satellite point on geodesic
        const ang = t * (0.09 / (idx + 1)) * (idx % 2 === 0 ? 1 : -1) + idx * 1.4;
        const ox = orbitCx + Math.cos(ang) * pulseR;
        const oy = orbitCy + Math.sin(ang) * pulseR;
        ctx.beginPath();
        ctx.arc(ox, oy, 1.8 + audioEnergy * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? idx % 2 === 0
            ? "rgba(120, 216, 223, 0.55)"
            : "rgba(228, 189, 122, 0.55)"
          : "rgba(14, 116, 144, 0.45)";
        ctx.fill();
      });

      // 2) Parallax starfield with subtle gravitational lensing near pointer
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const pActive = pointerRef.current.active;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x -= 0.06 * s.z;
        if (s.x < -10) s.x = width + 10;

        let drawX = s.x;
        let drawY = ((s.y - scrollY * 0.08 * s.z) % height + height) % height;

        // Subtle gravitational deflection near pointer
        if (pActive) {
          const dx = drawX - px;
          const dy = drawY - py;
          const distSq = dx * dx + dy * dy;
          if (distSq > 25 && distSq < 26000) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 161) * 11 * s.z;
            drawX += (dx / dist) * force;
            drawY += (dy / dist) * force;
          }
        }

        const twinkle =
          0.62 + 0.38 * Math.sin(t * s.twinkleSpeed + s.phase) + audioEnergy * 0.45;
        const alpha = Math.min(1, s.baseAlpha * twinkle * (isDark ? 0.9 : 0.42));

        let color: string;
        if (isDark) {
          color =
            s.hue === "cyan"
              ? `rgba(120, 216, 223, ${alpha})`
              : s.hue === "gold"
              ? `rgba(228, 189, 122, ${alpha})`
              : `rgba(237, 244, 250, ${alpha})`;
        } else {
          color =
            s.hue === "gold"
              ? `rgba(180, 83, 9, ${alpha * 0.65})`
              : `rgba(15, 118, 140, ${alpha * 0.65})`;
        }

        ctx.beginPath();
        ctx.arc(drawX, drawY, s.radius * (1 + audioEnergy * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }

      // 3) Rare subtle shooting stars
      if (isDark && time > nextMeteorAt) {
        nextMeteorAt = time + 5500 + Math.random() * 6500;
        shootingStars.push({
          x: width * (0.35 + Math.random() * 0.65),
          y: Math.random() * height * 0.45,
          vx: -(6.5 + Math.random() * 4.5),
          vy: 2.2 + Math.random() * 2.5,
          life: 0,
          maxLife: 36 + Math.random() * 18,
        });
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const m = shootingStars[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;
        const prog = m.life / m.maxLife;
        const alpha = Math.sin(prog * Math.PI) * 0.65;

        const grad = ctx.createLinearGradient(
          m.x,
          m.y,
          m.x - m.vx * 7,
          m.y - m.vy * 7
        );
        grad.addColorStop(0, `rgba(165, 243, 252, ${alpha})`);
        grad.addColorStop(1, "rgba(165, 243, 252, 0)");

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 7, m.y - m.vy * 7);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        if (m.life >= m.maxLife) shootingStars.splice(i, 1);
      }

      // 4) Do - Sol - Do gravitational wave ripples
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const rip = ripplesRef.current[i];
        rip.radius += 4.6;
        rip.alpha *= 0.986;

        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rip.color}, ${rip.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Subtle secondary harmonic ring
        if (rip.radius > 34) {
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, rip.radius - 26, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rip.color}, ${(rip.alpha * 0.4).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        if (rip.radius > rip.maxRadius || rip.alpha < 0.01) {
          ripplesRef.current.splice(i, 1);
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [isDark, disabled]);

  if (disabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print fixed inset-0 z-0 pointer-events-none w-full h-full"
    />
  );
};
