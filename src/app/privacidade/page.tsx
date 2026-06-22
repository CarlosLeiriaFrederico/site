"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "1. Recolha de Dados",
    content:
      "A AFK Digital recolhe dados pessoais fornecidos voluntariamente pelo utilizador, como nome, endereço de e-mail e número de telefone, aquando do preenchimento de formulários de contacto ou subscrição de newsletter.",
  },
  {
    title: "2. Finalidade do Tratamento",
    content:
      "Os dados recolhidos são utilizados exclusivamente para responder a pedidos de contacto, enviar comunicações comerciais (com consentimento) e melhorar os nossos serviços. Não vendemos nem partilhamos os seus dados com terceiros sem o seu consentimento.",
  },
  {
    title: "3. Armazenamento e Segurança",
    content:
      "Os seus dados são armazenados em servidores seguros e protegidos por medidas técnicas e organizacionais adequadas para prevenir acessos não autorizados, perda ou destruição.",
  },
  {
    title: "4. Direitos do Titular",
    content:
      "Tem direito a aceder, corrigir, eliminar ou opor-se ao tratamento dos seus dados pessoais. Para exercer estes direitos, contacte-nos através de afkdigitalsolucoes@gmail.com.",
  },
  {
    title: "5. Cookies",
    content:
      "Utilizamos cookies para melhorar a experiência de navegação. Consulte a nossa Política de Cookies para mais informações.",
  },
  {
    title: "6. Alterações à Política",
    content:
      "A AFK Digital reserva-se o direito de actualizar esta política a qualquer momento. As alterações serão publicadas nesta página com a respectiva data de actualização.",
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

export default function PrivacidadePage() {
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
            Política de <span className="text-[#ea1616]">Privacidade</span>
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
