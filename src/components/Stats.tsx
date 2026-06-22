"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 200, suffix: "+", label: "Clientes Ativos" },
  { value: 500, suffix: "+", label: "Projetos Entregues" },
  { value: 98, suffix: "%", label: "Satisfação" },
  { value: 5, suffix: "+", label: "Anos de Experiência" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-24">
      {/* Dark parallax bg */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-[#0a0a0a]"
      />
      {/* Red glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(234,22,22,0.12),transparent)]" />
      {/* Circuit lines overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(234,22,22,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(234,22,22,0.04)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50, scale: 0.85 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.06, transition: { duration: 0.2 } }}
              className="group text-center"
            >
              <div className="text-[2.6rem] font-black leading-none text-white md:text-[4.5rem] lg:text-[5.5rem]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 h-px w-8 bg-[#ea1616] mx-auto transition-all duration-300 group-hover:w-16" />
              <p className="mt-3 text-[0.75rem] font-bold uppercase tracking-[0.25em] text-white/40">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
