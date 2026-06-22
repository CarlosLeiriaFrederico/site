"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "1. Aceitação dos Termos",
    content:
      "Ao aceder e utilizar o website da AFK Digital, o utilizador aceita os presentes Termos e Condições na sua totalidade. Se não concordar com algum ponto, deverá deixar de utilizar o website.",
  },
  {
    title: "2. Serviços Prestados",
    content:
      "A AFK Digital presta serviços de desenvolvimento de software, consultoria em tecnologias de informação, cibersegurança e soluções de inteligência artificial. Os detalhes específicos de cada projecto são acordados por contrato individual.",
  },
  {
    title: "3. Propriedade Intelectual",
    content:
      "Todo o conteúdo publicado neste website — incluindo textos, imagens, logótipos e código — é propriedade da AFK Digital e está protegido por lei. É proibida a reprodução sem autorização prévia e escrita.",
  },
  {
    title: "4. Limitação de Responsabilidade",
    content:
      "A AFK Digital não se responsabiliza por danos directos ou indirectos resultantes do uso do website ou dos seus serviços, incluindo interrupções, erros técnicos ou perda de dados.",
  },
  {
    title: "5. Ligações Externas",
    content:
      "O website pode conter ligações para sites de terceiros. A AFK Digital não controla nem se responsabiliza pelo conteúdo desses sites.",
  },
  {
    title: "6. Alterações aos Termos",
    content:
      "A AFK Digital reserva-se o direito de modificar os presentes Termos a qualquer momento. As alterações entram em vigor a partir da data de publicação nesta página.",
  },
  {
    title: "7. Lei Aplicável",
    content:
      "Os presentes Termos regem-se pela legislação angolana. Qualquer litígio será resolvido nos tribunais competentes da República de Angola.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

export default function TermosPage() {
  return (
    <main className="relative min-h-screen bg-[#f8f8f6] text-[#111111]">
      <Navbar />

      <section className="pt-36 pb-24 mx-auto w-full max-w-[860px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#ea1616]" />
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-[#ea1616]">Legal</span>
          </div>
          <h1 className="text-[2.8rem] md:text-[4rem] font-black uppercase leading-[0.95] tracking-tight mb-4">
            Termos e <span className="text-[#ea1616]">Condições</span>
          </h1>
          <p className="text-[0.85rem] text-black/40 font-medium mb-16">Última actualização: Junho 2026</p>
        </motion.div>

        <div className="space-y-10">
          {sections.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="border-l-2 border-[#ea1616]/20 pl-6"
            >
              <h2 className="text-[1rem] font-black uppercase tracking-wide text-[#111111] mb-3">{s.title}</h2>
              <p className="text-[0.9rem] leading-relaxed text-black/60">{s.content}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
