"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

// All chars across all lines, with their base color and entry delay
const titleLines = [
  { text: "Tecnologia", red: false, baseDelay: 0.4 },
  { text: "que\u00A0move", red: false, baseDelay: 0.7 },
  { text: "o\u00A0seu\u00A0negócio.", red: true, baseDelay: 1.0 },
];

// Flatten all chars into one array so the wave index is global
const allChars = titleLines.flatMap((line) =>
  line.text.split("").map((char, i) => ({
    char,
    red: line.red,
    entryDelay: line.baseDelay + i * 0.03,
  }))
);

function WaveTitle() {
  // Build per-line spans from allChars, keeping line structure
  let globalIndex = 0;

  return (
    <h1 className="text-[2rem] font-black uppercase leading-[0.92] tracking-tight md:text-[3.2rem] lg:text-[4rem]">
      {titleLines.map((line, lineIdx) => {
        const chars = line.text.split("").map((char, charIdx) => {
          const idx = globalIndex++;
          return (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={{
                opacity: 1,
                y: [0, -6, 0],
                color: line.red
                  ? ["#ea1616", "#ff4444", "#ea1616"]
                  : ["#111111", "#555555", "#111111"],
              }}
              transition={{
                // entry
                opacity: { delay: allChars[idx].entryDelay, duration: 0.4 },
                // entry lift
                y: {
                  times: [0, 0.5, 1],
                  delay: allChars[idx].entryDelay,
                  duration: 0.4,
                  // after entry, start continuous wave
                  repeat: Infinity,
                  repeatDelay: (allChars.length * 0.06) - 0.5,
                  repeatType: "loop",
                },
                color: {
                  delay: allChars[idx].entryDelay + 0.4,
                  duration: 0.5,
                  repeat: Infinity,
                  repeatDelay: (allChars.length * 0.06) - 0.5,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
              style={{ display: "inline-block" }}
            >
              {char}
            </motion.span>
          );
        });

        return (
          <React.Fragment key={lineIdx}>
            {chars}
            {lineIdx < titleLines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </h1>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [18, -18]), { stiffness: 80, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-22, 22]), { stiffness: 80, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="inicio" className="relative overflow-hidden text-[#111111]">
      <div className="mx-auto flex w-full max-w-[1600px] items-center px-5 pb-0 pt-24 md:px-10 lg:px-16">
        <div className="grid w-full items-center gap-8 lg:grid-cols-2">

          {/* ── Left ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start pb-8 lg:pb-16 pr-0 lg:pr-8"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#ea1616]" />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-[#ea1616]">
                Inovação · Tecnologia · Crescimento
              </span>
            </motion.div>

            <WaveTitle />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="mt-7 max-w-[420px] text-[0.95rem] leading-relaxed text-black/60 md:text-[1rem]"
            >
              Soluções completas e inovadoras para impulsionar, proteger e
              transformar o seu negócio.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#servicos"
                className="group relative overflow-hidden rounded-full bg-[#ea1616] px-7 py-3.5 text-[0.78rem] font-bold uppercase tracking-[0.2em] text-white shadow-lg shadow-[#ea1616]/30 transition-all duration-300 hover:shadow-[#ea1616]/50 hover:scale-105 active:scale-95 touch-manipulation"
              >
                <span className="relative z-10">Ver Soluções</span>
                <span className="absolute inset-0 -translate-x-full bg-black transition-transform duration-300 group-hover:translate-x-0" />
              </a>
              <a
                href="#contactos"
                className="rounded-full border border-black/20 px-7 py-3.5 text-[0.78rem] font-bold uppercase tracking-[0.2em] text-black/70 transition-all duration-300 hover:border-[#ea1616] hover:text-[#ea1616] hover:scale-105 active:scale-95 touch-manipulation"
              >
                Falar Connosco
              </a>
            </motion.div>
          </motion.div>

          {/* ── Right: 3D floating image ── */}
          <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative flex items-center justify-center lg:justify-end"
            style={{ perspective: 1000 }}
          >
            {/* Red ambient glow */}
            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.08, 1],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ x: "-50%", y: "-50%" }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] rounded-full bg-[#ea1616]/10 blur-[80px]"
            />

            {/* Floating cube image with 3D tilt */}
            <motion.div
              animate={{
                y: [0, -18, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative"
            >
              <img
                src="/hero-afk.png"
                alt="AFK Digital – Tecnologia"
                className="w-full max-w-[580px] object-contain lg:max-w-[720px]"
                style={{
                  mixBlendMode: "multiply",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 78% 78% at 50% 48%, black 30%, rgba(0,0,0,0.7) 52%, transparent 72%)",
                  maskImage:
                    "radial-gradient(ellipse 78% 78% at 50% 48%, black 30%, rgba(0,0,0,0.7) 52%, transparent 72%)",
                  filter: "drop-shadow(0 40px 60px rgba(234,22,22,0.18))",
                }}
              />
            </motion.div>

            {/* Floating stat cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8, duration: 0.6 }}
              className="absolute right-0 top-16 rounded-2xl border border-black/5 bg-white/80 px-5 py-4 shadow-xl backdrop-blur-md"
            >
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black/40">Clientes Ativos</p>
              <p className="mt-0.5 text-2xl font-black text-[#111]">200<span className="text-[#ea1616]">+</span></p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2.0, duration: 0.6 }}
              className="absolute bottom-20 left-0 rounded-2xl border border-black/5 bg-white/80 px-5 py-4 shadow-xl backdrop-blur-md"
            >
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black/40">Projetos Entregues</p>
              <p className="mt-0.5 text-2xl font-black text-[#111]">500<span className="text-[#ea1616]">+</span></p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
