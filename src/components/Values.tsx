"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import { Zap, Target, Shield, Award, Star, TrendingUp } from "lucide-react";

const values = [
  {
    title: "Inovação",
    description: "Aplicamos tecnologia de ponta para criar soluções que antecipam as necessidades do mercado e colocam o seu negócio à frente.",
    icon: Zap,
    number: "01",
    detail: "Estamos constantemente explorando novas fronteiras tecnológicas, desde IA até infraestruturas em nuvem, para garantir que nossos clientes nunca fiquem para trás."
  },
  {
    title: "Compromisso",
    description: "Cada projeto é tratado com dedicação total. O seu sucesso é o nosso sucesso — entregamos resultados mensuráveis.",
    icon: Target,
    number: "02",
    detail: "Nossa métrica de sucesso não é apenas a entrega do código, mas o impacto real que nossas soluções geram no faturamento e na eficiência da sua empresa."
  },
  {
    title: "Qualidade",
    description: "Garantimos a mais alta qualidade em cada entrega, com processos rigorosos de teste e validação.",
    icon: Star,
    number: "03",
    detail: "Implementamos metodologias ágeis e práticas de desenvolvimento que asseguram a estabilidade, segurança e performance de todas as nossas soluções."
  },
  {
    title: "Transparência",
    description: "Relações claras, éticas e confiáveis. Comunicamos de forma aberta em todas as fases do projeto.",
    icon: Shield,
    number: "04",
    detail: "Acreditamos que parcerias sólidas nascem da confiança. Por isso, mantemos canais de comunicação abertos e relatórios detalhados sobre cada etapa do desenvolvimento."
  },
  {
    title: "Excelência",
    description: "Padrão elevado em todos os serviços. Não entregamos apenas o que foi pedido — entregamos o melhor possível.",
    icon: Award,
    number: "05",
    detail: "A qualidade está no nosso DNA. Cada linha de código e cada decisão estratégica passa por rigorosos processos de controle para garantir a máxima performance."
  },
  {
    title: "Resultados",
    description: "Focamos em entregar valor real e mensurável que impulsiona o crescimento do seu negócio.",
    icon: TrendingUp,
    number: "06",
    detail: "Nossas soluções são desenhadas para gerar impacto imediato e sustentável, com métricas claras que demonstram o retorno sobre o investimento."
  },
];

interface ValueItemProps {
  value: typeof values[0];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

function ValueItem({ value, index, total, scrollYProgress }: ValueItemProps) {
  // We need to map the global scrollYProgress (0 to 1) to individual item visibility.
  // We have 6 items. The section is huge (1200vh).
  // Item 0: visible from 0 to 0.166
  // Item 1: visible from 0.166 to 0.333
  // Item 2: visible from 0.333 to 0.50
  // Item 3: visible from 0.50 to 0.666
  // Item 4: visible from 0.666 to 0.833
  // Item 5: visible from 0.833 to 1.0
  
  const step = 1 / total;
  const start = index * step;
  const end = start + step;
  
  // We add a tiny padding (0.02) to create a smooth crossfade instead of hard cuts
  const fadeInStart = start;
  const fadeInEnd = start + 0.08;
  const fadeOutStart = end - 0.08;
  const fadeOutEnd = end;

  // Se for o primeiro item, ele já começa visível (opacity 1 em 0)
  // Se for o último, ele termina visível (opacity 1 em 1) até o fim do scroll
  const opacityInput = index === 0
    ? [0, 0.15, fadeOutStart, fadeOutEnd, 1]
    : index === total - 1
      ? [0, fadeInStart, fadeInEnd, 1]
      : [0, fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd, 1];

  const opacityOutput = index === 0
    ? [1, 1, 1, 0, 0]
    : index === total - 1
      ? [0, 0, 1, 1]
      : [0, 0, 1, 1, 0, 0];

  const opacity = useTransform(scrollYProgress, opacityInput, opacityOutput);

  // Y movement (slide up slightly as it appears)
  const yInput = index === 0
    ? [0, 0.15, fadeOutStart, fadeOutEnd, 1]
    : index === total - 1
      ? [0, fadeInStart, fadeInEnd, 1]
      : [0, fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd, 1];

  const yOutput = index === 0
    ? [0, 0, 0, -30, -30]
    : index === total - 1
      ? [30, 30, 0, 0]
      : [30, 30, 0, 0, -30, -30];

  const y = useTransform(scrollYProgress, yInput, yOutput);

  const pointerEvents = useTransform(opacity, (v) => (v === 0 ? "none" : "auto"));

  return (
    <motion.div
      style={{ 
        opacity, 
        y,
        pointerEvents,
        zIndex: total - index // O primeiro item fica por cima inicialmente
      }}
      className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-[#f5f5f3]"
    >
      <span className="text-[2.5rem] font-black leading-none text-black/5 select-none mb-2">
        {value.number}
      </span>

      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[10px] bg-white shadow-md text-[#ea1616]">
        <value.icon size={18} strokeWidth={2} />
      </div>

      <h3 className="mb-2 text-[1.8rem] md:text-[2.2rem] font-black uppercase leading-tight tracking-tight">
        {value.title}
      </h3>

      <p className="mb-4 text-[0.95rem] md:text-[1rem] leading-relaxed text-black/70 max-w-[400px]">
        {value.description}
      </p>

      <p className="text-[0.85rem] md:text-[0.9rem] leading-relaxed text-black/40 max-w-[350px] border-l-2 border-[#ea1616]/20 pl-4 italic">
        {value.detail}
      </p>
    </motion.div>
  );
}

export default function Values() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  return (
    <section id="sobre" className="bg-[#f5f5f3] text-[#111111]">
      {/* ── MOBILE: stacked cards ── */}
      <div className="md:hidden px-5 py-14">
        <div className="flex items-center gap-3 mb-3">
          <span className="h-px w-8 bg-[#ea1616]" />
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-[#ea1616]">Quem Somos</span>
        </div>
        <h2 className="text-[2.2rem] font-black uppercase leading-[0.92] tracking-tight mb-4">
          Os Nossos<br /><span className="text-[#ea1616]">Valores</span>
        </h2>
        <p className="text-[0.88rem] leading-relaxed text-black/60 mb-10">
          A AFK DIGITAL é uma empresa focada em inovação, tecnologia e soluções inteligentes para negócios modernos.
        </p>
        <div className="flex flex-col gap-4">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white p-5 shadow-sm border border-black/5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ea1616]/10 text-[#ea1616]">
                  <value.icon size={18} strokeWidth={2} />
                </div>
                <span className="text-[0.6rem] font-black uppercase tracking-[0.25em] text-black/30">{value.number}</span>
              </div>
              <h3 className="text-[1rem] font-black uppercase tracking-tight mb-1">{value.title}</h3>
              <p className="text-[0.82rem] leading-relaxed text-black/60">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── DESKTOP: scroll-driven ── */}
      <div ref={containerRef} className="relative h-[1200vh] hidden md:block">
        <div className="sticky top-0 h-screen w-full lg:flex overflow-hidden border-y border-black/5 bg-[#ededeb]/30 shadow-inner">
          <div className="relative w-full lg:w-1/2 h-full order-2 lg:order-1">
            {values.map((value, index) => (
              <ValueItem
                key={value.title}
                value={value}
                index={index}
                total={values.length}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
          <div className="hidden lg:flex w-1/2 flex-col justify-center px-16 lg:px-24 order-1 lg:order-2 bg-[#ededeb]">
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="flex items-center gap-4 mb-6">
                <span className="h-px w-12 bg-[#ea1616]" />
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-[#ea1616]">Quem Somos</span>
              </div>
              <h2 className="text-[3.2rem] md:text-[4.5rem] lg:text-[5.5rem] font-black uppercase leading-[0.92] tracking-tight mb-8">
                Os Nossos<br /><span className="text-[#ea1616]">Valores</span>
              </h2>
              <p className="max-w-[420px] text-[0.95rem] md:text-[1rem] leading-relaxed text-black/60 font-medium">
                A AFK DIGITAL é uma empresa focada em inovação, tecnologia e soluções inteligentes para negócios modernos. Atuamos no desenvolvimento de soluções digitais, prestação de serviços tecnológicos e consultoria estratégica.
              </p>
              <div className="mt-12 relative h-32 w-px bg-black/10 mx-1">
                <motion.div style={{ scaleY: scrollYProgress }} className="absolute top-0 left-0 w-full h-full bg-[#ea1616] origin-top" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
