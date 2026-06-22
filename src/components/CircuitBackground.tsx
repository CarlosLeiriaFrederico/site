"use client";

import { useEffect, useRef } from "react";

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Circuit nodes
    type Node = { x: number; y: number; r: number; pulse: number; speed: number };
    type Line = { x1: number; y1: number; x2: number; y2: number; progress: number; speed: number; red: boolean };
    type Particle = { x: number; y: number; vx: number; vy: number; life: number; maxLife: number };

    const nodes: Node[] = [];
    const lines: Line[] = [];
    const particles: Particle[] = [];

    const buildCircuit = () => {
      nodes.length = 0;
      lines.length = 0;

      const cols = 10;
      const rows = 7;
      const gx = canvas.width / cols;
      const gy = canvas.height / rows;

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const jitter = 18;
          nodes.push({
            x: c * gx + (Math.random() - 0.5) * jitter,
            y: r * gy + (Math.random() - 0.5) * jitter,
            r: Math.random() * 2.5 + 1,
            pulse: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.02 + 0.01,
          });
        }
      }

      // Connect nearby nodes with L-shaped circuit lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160 && Math.random() > 0.55) {
            lines.push({
              x1: nodes[i].x,
              y1: nodes[i].y,
              x2: nodes[j].x,
              y2: nodes[j].y,
              progress: Math.random(),
              speed: Math.random() * 0.003 + 0.001,
              red: Math.random() > 0.82,
            });
          }
        }
      }
    };

    buildCircuit();

    const spawnParticle = () => {
      if (particles.length > 40) return;
      const line = lines[Math.floor(Math.random() * lines.length)];
      particles.push({
        x: line.x1,
        y: line.y1,
        vx: (line.x2 - line.x1) * 0.004,
        vy: (line.y2 - line.y1) * 0.004,
        life: 0,
        maxLife: 120 + Math.random() * 80,
      });
    };

    let tick = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      tick++;

      if (tick % 18 === 0) spawnParticle();

      // Lines
      for (const l of lines) {
        ctx.beginPath();
        ctx.moveTo(l.x1, l.y1);
        // L-shaped: go horizontal then vertical
        ctx.lineTo(l.x2, l.y1);
        ctx.lineTo(l.x2, l.y2);
        ctx.strokeStyle = l.red
          ? "rgba(234,22,22,0.18)"
          : "rgba(0,0,0,0.07)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Nodes
      for (const n of nodes) {
        n.pulse += n.speed;
        const alpha = 0.25 + Math.sin(n.pulse) * 0.15;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,0,0,${alpha})`;
        ctx.fill();

        // Occasional red node
        if (n.r > 2.8) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(234,22,22,${alpha * 0.3})`;
          ctx.fill();
        }
      }

      // Particles (signal dots travelling along lines)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        const alpha = 1 - p.life / p.maxLife;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(234,22,22,${alpha * 0.9})`;
        ctx.fill();
        if (p.life >= p.maxLife) particles.splice(i, 1);
      }

      animFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 h-full w-full"
      style={{ zIndex: 0, pointerEvents: "none" }}
    />
  );
}
