"use client";

import React, { useEffect, useRef } from "react";

interface StarfieldCanvasProps {
  nightVision?: boolean;
}

export function StarfieldCanvas({ nightVision = false }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Generate accurate star distribution with magnitudes
    const starCount = 350;
    const stars: Array<{
      x: number;
      y: number;
      radius: number;
      baseAlpha: number;
      alpha: number;
      twinkleSpeed: number;
      isColorWarm: boolean;
    }> = [];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() < 0.85 ? Math.random() * 0.9 + 0.3 : Math.random() * 1.6 + 0.8,
        baseAlpha: Math.random() * 0.7 + 0.3,
        alpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        isColorWarm: Math.random() < 0.25,
      });
    }

    // Occasional subtle meteor streak
    let meteor: {
      x: number;
      y: number;
      dx: number;
      dy: number;
      len: number;
      alpha: number;
      active: boolean;
    } | null = null;

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Render Stars with subtle scintillating atmospheric seeing
      for (const s of stars) {
        s.alpha = s.baseAlpha + Math.sin(frame * s.twinkleSpeed) * 0.25;
        const finalAlpha = Math.max(0.1, Math.min(1, s.alpha));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);

        if (nightVision) {
          ctx.fillStyle = `rgba(239, 68, 68, ${finalAlpha * 0.75})`;
        } else {
          ctx.fillStyle = s.isColorWarm
            ? `rgba(245, 208, 115, ${finalAlpha})` // Brass/warm yellow star
            : `rgba(224, 236, 255, ${finalAlpha})`; // Pure high-mag star
        }
        ctx.fill();
      }

      // Spontaneous meteor stream (every ~350 frames)
      if (!meteor && Math.random() < 0.003) {
        meteor = {
          x: Math.random() * width * 0.8,
          y: Math.random() * height * 0.3,
          dx: Math.random() * 6 + 10,
          dy: Math.random() * 4 + 7,
          len: Math.random() * 80 + 100,
          alpha: 1,
          active: true,
        };
      }

      if (meteor) {
        ctx.beginPath();
        const grad = ctx.createLinearGradient(
          meteor.x,
          meteor.y,
          meteor.x - meteor.dx * 8,
          meteor.y - meteor.dy * 8
        );
        if (nightVision) {
          grad.addColorStop(0, `rgba(239, 68, 68, ${meteor.alpha})`);
          grad.addColorStop(1, "rgba(239, 68, 68, 0)");
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${meteor.alpha})`);
          grad.addColorStop(0.3, `rgba(194, 157, 56, ${meteor.alpha * 0.8})`);
          grad.addColorStop(1, "rgba(64, 121, 168, 0)");
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - meteor.dx * 8, meteor.y - meteor.dy * 8);
        ctx.stroke();

        meteor.x += meteor.dx;
        meteor.y += meteor.dy;
        meteor.alpha -= 0.035;

        if (meteor.alpha <= 0 || meteor.x > width || meteor.y > height) {
          meteor = null;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [nightVision]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-60 transition-opacity duration-700"
    />
  );
}
