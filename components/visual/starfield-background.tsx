"use client";

import React, { useEffect, useRef } from "react";

interface StarfieldBackgroundProps {
  density?: number;
  interactive?: boolean;
}

export function StarfieldBackground({
  density = 140,
  interactive = true,
}: StarfieldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates for subtle interactive parallax
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // Star model
    interface Star {
      x: number;
      y: number;
      z: number;
      baseRadius: number;
      color: string;
      alpha: number;
      twinkleSpeed: number;
      twinkleOffset: number;
    }

    interface Meteor {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      opacity: number;
      decay: number;
      color: string;
    }

    let stars: Star[] = [];
    const meteors: Meteor[] = [];

    const starColors = [
      "rgba(255, 255, 255,", // Neutral white
      "rgba(224, 237, 255,", // O/B class blue-white
      "rgba(255, 241, 204,", // G class yellowish (Sun-like)
      "rgba(212, 175, 55,",  // Kepler Brass-gold
      "rgba(255, 180, 160,", // M class orange-red
    ];

    const initStars = () => {
      stars = [];
      const count = Math.floor((width * height) / 10000) * (density / 100);
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: Math.random() * 0.8 + 0.2, // depth factor
          baseRadius: Math.random() < 0.88 ? Math.random() * 0.9 + 0.3 : Math.random() * 1.5 + 1.0,
          color: starColors[Math.floor(Math.random() * starColors.length)],
          alpha: Math.random() * 0.7 + 0.3,
          twinkleSpeed: Math.random() * 0.03 + 0.008,
          twinkleOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    const spawnMeteor = () => {
      if (Math.random() > 0.015) return; // Rare realistic meteor streaks
      meteors.push({
        x: Math.random() * (width * 0.8),
        y: Math.random() * (height * 0.4),
        length: Math.random() * 80 + 50,
        speed: Math.random() * 12 + 10,
        angle: (Math.PI / 4) + (Math.random() * 0.2 - 0.1), // ~45 deg downward
        opacity: 0.9,
        decay: Math.random() * 0.02 + 0.015,
        color: Math.random() > 0.3 ? "rgba(220, 245, 255," : "rgba(255, 215, 0,",
      });
    };

    initStars();

    let frame = 0;
    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      const offsetX = (mouseX - width / 2) * 0.03;
      const offsetY = (mouseY - height / 2) * 0.03;

      // Draw Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = Math.sin(frame * s.twinkleSpeed + s.twinkleOffset) * 0.35 + 0.65;
        const finalAlpha = Math.max(0.1, Math.min(1, s.alpha * twinkle));

        // Parallax shift based on depth
        const px = s.x - offsetX * s.z;
        const py = s.y - offsetY * s.z;

        ctx.fillStyle = `${s.color}${finalAlpha})`;
        ctx.beginPath();
        ctx.arc(px, py, s.baseRadius * (0.8 + 0.3 * twinkle), 0, Math.PI * 2);
        ctx.fill();

        // Subtle glow for bright stars
        if (s.baseRadius > 1.2 && finalAlpha > 0.7) {
          ctx.fillStyle = `${s.color}${finalAlpha * 0.18})`;
          ctx.beginPath();
          ctx.arc(px, py, s.baseRadius * 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Meteors
      spawnMeteor();
      for (let m = meteors.length - 1; m >= 0; m--) {
        const meteor = meteors[m];
        meteor.x += Math.cos(meteor.angle) * meteor.speed;
        meteor.y += Math.sin(meteor.angle) * meteor.speed;
        meteor.opacity -= meteor.decay;

        if (meteor.opacity <= 0 || meteor.x > width || meteor.y > height) {
          meteors.splice(m, 1);
          continue;
        }

        const tailX = meteor.x - Math.cos(meteor.angle) * meteor.length;
        const tailY = meteor.y - Math.sin(meteor.angle) * meteor.length;

        const grad = ctx.createLinearGradient(tailX, tailY, meteor.x, meteor.y);
        grad.addColorStop(0, `${meteor.color} 0)`);
        grad.addColorStop(0.8, `${meteor.color} ${meteor.opacity * 0.5})`);
        grad.addColorStop(1, `${meteor.color} ${meteor.opacity})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(meteor.x, meteor.y);
        ctx.stroke();

        // Meteor head spark
        ctx.fillStyle = `rgba(255, 255, 255, ${meteor.opacity})`;
        ctx.beginPath();
        ctx.arc(meteor.x, meteor.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [density, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70 transition-opacity duration-1000"
      aria-hidden="true"
    />
  );
}
