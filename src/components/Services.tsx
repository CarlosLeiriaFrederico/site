"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  Code2, Headphones, ShieldCheck, BrainCircuit, ShoppingCart, GraduationCap,
} from "lucide-react";

const services = [
  {
    title: "Desenvolvimento de Software",
    description: "Desenvolvemos soluções de software personalizadas, escaláveis e eficientes para o seu negócio.",
    icon: Code2,
    tag: "Dev",
    longDesc: "A nossa equipa cria aplicações web e mobile modernas que encantam utilizadores e escalam com o crescimento da empresa.",
    // Futuristic code / neon circuit board
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=2000&q=90",
  },
  {
    title: "Consultoria e Serviços de TI",
    description: "Apoiamos empresas com consultoria especializada e serviços de TI alinhados aos objetivos empresariais.",
    icon: Headphones,
    tag: "TI",
    longDesc: "Traçamos roteiros tecnológicos claros para otimizar processos, reduzir custos e aumentar a eficiência operacional.",
    // Futuristic server room / data center
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=2000&q=90",
  },
  {
    title: "Infraestruturas e Cibersegurança",
    description: "Construímos infraestruturas robustas e seguras para proteger os seus dados e sistemas críticos.",
    icon: ShieldCheck,
    tag: "Sec",
    longDesc: "Implementamos firewalls, criptografia e monitoramento 24/7 para garantir que os seus dados estejam sempre protegidos.",
    // Futuristic cyber / lock / digital security
    image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=2000&q=90",
  },
  {
    title: "Inovação e Sistemas Inteligentes",
    description: "Inteligência artificial e tecnologias avançadas para criar soluções que antecipam o futuro.",
    icon: BrainCircuit,
    tag: "AI",
    longDesc: "Integramos IA e Machine Learning para automatizar tarefas complexas e oferecer insights que colocam a sua empresa à frente.",
    // Futuristic AI / neural network / brain
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=2000&q=90",
  },
  {
    title: "Comercialização Tecnológica",
    description: "Equipamentos tecnológicos modernos e soluções empresariais para maximizar a produtividade.",
    icon: ShoppingCart,
    tag: "Tech",
    longDesc: "Fornecemos hardware e software empresarial de topo, com parceria com os principais fabricantes do mercado.",
    // Futuristic smart city / tech commerce
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=2000&q=90",
  },
  {
    title: "Formação e Capacitação",
    description: "Capacitamos profissionais e equipas para os desafios e oportunidades do mundo digital.",
    icon: GraduationCap,
    tag: "Edu",
    longDesc: "Os nossos programas cobrem desde literacia digital básica até especializações técnicas avançadas em cloud e segurança.",
    // Futuristic digital learning / hologram
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=2000&q=90",
  },
];

// Ken Burns directions — each service gets a unique pan direction
const kenBurns = [
  { x: [0, -30], y: [0, -15], scale: [1, 1.12] },
  { x: [0,  20], y: [0, -20], scale: [1, 1.10] },
  { x: [0, -20], y: [0,  15], scale: [1, 1.12] },
  { x: [0,  25], y: [0,  10], scale: [1, 1.08] },
  { x: [0, -15], y: [0, -25], scale: [1, 1.11] },
  { x: [0,  10], y: [0,  20], scale: [1, 1.09] },
];

interface ServiceItemProps {
  service: typeof services[0];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

function ServiceItem({ service, index, total, scrollYProgress }: ServiceItemProps) {
  const step = 1 / total;
  const start = index * step;
  const end = start + step;
  const fadeInEnd = start + 0.08;
  const fadeOutStart = end - 0.08;

  const opacityInput = index === 0
    ? [0, 0.12, fadeOutStart, end, 1]
    : index === total - 1
      ? [0, start, fadeInEnd, 1]
      : [0, start, fadeInEnd, fadeOutStart, end, 1];

  const opacityOutput = index === 0
    ? [1, 1, 1, 0, 0]
    : index === total - 1
      ? [0, 0, 1, 1]
      : [0, 0, 1, 1, 0, 0];

  const yInput = opacityInput;
  const yOutput = index === 0
    ? [0, 0, 0, -50, -50]
    : index === total - 1
      ? [50, 50, 0, 0]
      : [50, 50, 0, 0, -50, -50];

  const opacity = useTransform(scrollYProgress, opacityInput, opacityOutput);
  const y = useTransform(scrollYProgress, yInput, yOutput);
  const pointerEvents = useTransform(opacity, (v) => (v < 0.1 ? "none" : "auto"));

  return (
    <motion.div
      style={{ opacity, y, pointerEvents, zIndex: total - index }}
      className="absolute inset-0 flex items-end"
    >
      {/* Content panel */}
      <div className="relative z-10 w-full px-8 md:px-14 pb-14 md:pb-20 max-w-3xl">
        {/* Tag */}
        <div className="flex items-center gap-3 mb-5">
          <span className="w-2 h-2 rounded-full bg-[#ea1616] inline-block" />
          <span className="text-[0.65rem] font-black uppercase tracking-[0.35em] text-[#ea1616]">
            0{index + 1} — {service.tag}
          </span>
        </div>

        {/* Icon + Title */}
        <div className="flex items-start gap-4 mb-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#ea1616] text-white shadow-xl shadow-[#ea1616]/40 mt-1">
            <service.icon size={26} strokeWidth={1.8} />
          </div>
          <h3 className="text-[2rem] md:text-[2.6rem] font-black uppercase leading-[1] tracking-tight text-white"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}>
            {service.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-[1rem] leading-relaxed text-white font-medium mb-3 max-w-xl"
          style={{ textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}>
          {service.description}
        </p>
        <p className="text-[0.85rem] leading-relaxed text-white/70 max-w-lg border-l-2 border-[#ea1616] pl-4 mb-8">
          {service.longDesc}
        </p>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 28px rgba(234,22,22,0.6)" }}
          whileTap={{ scale: 0.97 }}
          className="h-12 px-8 bg-[#ea1616] text-white text-[0.75rem] font-bold uppercase tracking-[0.2em] rounded-full shadow-lg hover:bg-white hover:text-[#ea1616] transition-colors duration-300"
        >
          Saber Mais
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setActiveIndex(Math.min(Math.floor(v * services.length), services.length - 1));
    });
    return unsub;
  }, [scrollYProgress]);

  /* ── MOBILE: swipeable cards ── */
  if (isMobile) {
    return (
      <section id="servicos" className="bg-black text-white py-12">
        {/* Header */}
        <div className="px-5 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-[#ea1616]" />
            <span className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-[#ea1616]">Os Nossos Serviços</span>
          </div>
          <h2 className="text-[2.2rem] font-black uppercase leading-[0.92] tracking-tight">
            O que<br /><span className="text-[#ea1616]">fazemos</span>
          </h2>
        </div>

        {/* Horizontal scroll cards */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-6 scrollbar-none"
          style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="relative flex-none w-[80vw] h-[70vw] max-h-[320px] rounded-3xl overflow-hidden snap-start"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                sizes="80vw"
                quality={80}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-5 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ea1616] text-white">
                    <service.icon size={16} strokeWidth={2} />
                  </div>
                  <span className="text-[0.6rem] font-black uppercase tracking-[0.25em] text-[#ea1616]">{service.tag}</span>
                </div>
                <h3 className="text-[1rem] font-black uppercase leading-tight text-white mb-1">
                  {service.title}
                </h3>
                <p className="text-[0.75rem] text-white/70 leading-relaxed line-clamp-2">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-2">
          {services.map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20" />
          ))}
        </div>
      </section>
    );
  }

  /* ── DESKTOP: scroll-driven fullscreen ── */
  return (
    <section id="servicos" className="bg-black text-white">
      <div ref={containerRef} className="relative h-[1000vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">

          {/* BACKGROUND IMAGES with Ken Burns */}
          {services.map((service, index) => {
            const kb = kenBurns[index];
            const isActive = index === activeIndex;
            return (
              <motion.div
                key={service.title}
                className="absolute inset-0"
                animate={{ opacity: isActive ? 1 : 0, zIndex: isActive ? 1 : 0 }}
                transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <motion.div
                  className="absolute inset-0"
                  animate={isActive
                    ? { scale: kb.scale as [number, number], x: kb.x as [number, number], y: kb.y as [number, number] }
                    : { scale: 1, x: 0, y: 0 }
                  }
                  transition={{ duration: 10, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                    sizes="100vw"
                    quality={90}
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
              </motion.div>
            );
          })}

          {/* TOP BAR */}
          <div className="absolute top-8 left-14 z-20 flex items-center gap-4">
            <span className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-white/40">Os Nossos Serviços</span>
            <div className="relative h-px w-20 bg-white/15">
              <motion.div className="absolute inset-y-0 left-0 bg-[#ea1616] origin-left" style={{ scaleX: scrollYProgress }} />
            </div>
            <span className="text-[0.6rem] font-bold text-white/40 tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
            </span>
          </div>

          {/* SERVICE CONTENT */}
          <div className="absolute inset-0 z-10">
            {services.map((service, index) => (
              <ServiceItem
                key={service.title}
                service={service}
                index={index}
                total={services.length}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>

          {/* RIGHT NAV DOTS */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3 items-center">
            {services.map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: i === activeIndex ? 24 : 6,
                  opacity: i === activeIndex ? 1 : 0.3,
                  backgroundColor: i === activeIndex ? "#ea1616" : "#ffffff",
                }}
                transition={{ duration: 0.3 }}
                className="w-1.5 rounded-full"
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
