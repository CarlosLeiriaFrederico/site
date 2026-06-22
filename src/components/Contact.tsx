"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const orgChart = {
  ceo: { title: "CEO & Fundador", name: "Direcção Geral" },
  departments: [
    {
      title: "Tecnologia & Dev",
      roles: ["Desenvolvimento Web", "Desenvolvimento Mobile", "Infraestrutura"],
    },
    {
      title: "Consultoria & IA",
      roles: ["Consultoria TI", "Inteligência Artificial", "Cibersegurança"],
    },
    {
      title: "Comercial & Marketing",
      roles: ["Vendas", "Marketing Digital", "Parcerias"],
    },
    {
      title: "Suporte & Operações",
      roles: ["Suporte Técnico", "Gestão de Projectos", "Administração"],
    },
  ],
};

function OrgChart() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="flex flex-col items-center">

      {/* CEO */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, ease: "backOut" }}
        className="relative rounded-2xl border border-[#ea1616]/50 bg-[#ea1616]/10 px-8 py-4 text-center backdrop-blur-sm w-full max-w-[260px] shadow-lg shadow-[#ea1616]/10"
      >
        {/* pulse ring */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-2xl border border-[#ea1616]/40"
        />
        <p className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-[#ea1616] mb-1">
          {orgChart.ceo.title}
        </p>
        <p className="text-[1rem] font-black uppercase text-white">{orgChart.ceo.name}</p>
      </motion.div>

      {/* Line down */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.5 }}
        style={{ originY: 0 }}
        className="w-px h-8 bg-gradient-to-b from-[#ea1616]/60 to-[#ea1616]/20"
      />

      {/* Horizontal bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.7 }}
        style={{ originX: 0.5 }}
        className="relative w-full h-px bg-gradient-to-r from-transparent via-[#ea1616]/40 to-transparent"
      >
        {[12.5, 37.5, 62.5, 87.5].map((pos) => (
          <motion.div
            key={pos}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.9 }}
            style={{ originY: 0, left: `${pos}%` }}
            className="absolute top-0 w-px h-6 bg-[#ea1616]/30"
          />
        ))}
      </motion.div>

      {/* Department cards */}
      <div className="grid grid-cols-2 gap-3 mt-6 w-full">
        {orgChart.departments.map((dept, i) => (
          <motion.div
            key={dept.title}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 1 + i * 0.12, ease: "backOut" }}
            whileHover={{ y: -4, borderColor: "rgba(234,22,22,0.4)", transition: { duration: 0.2 } }}
            className="rounded-xl border border-white/8 bg-white/4 p-4 backdrop-blur-sm cursor-default group"
          >
            {/* top accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.4, delay: 1.1 + i * 0.12 }}
              style={{ originX: 0 }}
              className="h-[2px] w-full bg-gradient-to-r from-[#ea1616]/60 to-transparent mb-3 rounded-full"
            />
            <p className="text-[0.7rem] font-black uppercase tracking-wider text-white mb-3 group-hover:text-[#ea1616] transition-colors duration-300">
              {dept.title}
            </p>
            <ul className="space-y-1.5">
              {dept.roles.map((role, ri) => (
                <motion.li
                  key={role}
                  initial={{ opacity: 0, x: -8 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: 1.2 + i * 0.12 + ri * 0.06 }}
                  className="flex items-center gap-2 text-[0.7rem] text-white/50"
                >
                  <span className="h-1 w-1 rounded-full bg-[#ea1616] shrink-0" />
                  {role}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contactos" className="relative overflow-hidden py-32 text-white">
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_50%,rgba(234,22,22,0.1),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(234,22,22,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(234,22,22,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 md:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-8 bg-[#ea1616]" />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.35em] text-[#ea1616]">Contacte-nos</span>
            </div>
            <h2 className="text-[2.6rem] md:text-[4.5rem] lg:text-[5.5rem] font-black uppercase leading-[0.92] tracking-tight">
              Vamos<br />
              transformar<br />
              o seu <span className="text-[#ea1616]">negócio.</span>
            </h2>
            <p className="mt-6 max-w-[420px] text-[0.9rem] md:text-[1rem] leading-relaxed text-white/50">
              Pronto para dar o próximo passo? A nossa equipa está disponível para ajudar a encontrar a solução certa para si.
            </p>
            <motion.a
              href="mailto:afkdigitalsolucoes@gmail.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#ea1616] px-7 py-4 text-[0.78rem] font-bold uppercase tracking-[0.2em] text-white shadow-lg shadow-[#ea1616]/30 transition-shadow hover:shadow-[#ea1616]/50 touch-manipulation"
            >
              Falar Connosco
              <ArrowUpRight size={16} />
            </motion.a>
          </motion.div>

          {/* Right: Organigrama */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-3">
              <span className="h-px w-8 bg-[#ea1616]" />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.35em] text-[#ea1616]">Estrutura da Empresa</span>
            </div>
            <h3 className="text-[1.6rem] md:text-[2rem] font-black uppercase leading-tight tracking-tight mb-8">
              Organigrama
            </h3>
            <OrgChart />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
