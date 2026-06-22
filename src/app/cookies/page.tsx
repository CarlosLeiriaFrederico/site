"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "1. O que são Cookies?",
    content:
      "Cookies são pequenos ficheiros de texto armazenados no seu dispositivo quando visita um website. Permitem que o site recorde as suas preferências e melhore a experiência de navegação.",
  },
  {
    title: "2. Tipos de Cookies que Utilizamos",
    content:
      "Utilizamos cookies essenciais (necessários para o funcionamento do site), cookies de desempenho (para analisar o tráfego e comportamento dos utilizadores) e cookies de funcionalidade (para memorizar preferências).",
  },
  {
    title: "3. Cookies de Terceiros",
    content:
      "Podemos utilizar serviços de terceiros, como o Google Analytics, que instalam os seus próprios cookies para recolher informações estatísticas de forma anónima.",
  },
  {
    title: "4. Gestão de Cookies",
    content:
      "Pode configurar o seu navegador para recusar todos os cookies ou para ser notificado quando um cookie é enviado. Note que algumas funcionalidades do site podem não funcionar correctamente sem cookies.",
  },
  {
    title: "5. Consentimento",
    content:
      "Ao continuar a navegar no nosso website, o utilizador consente a utilização de cookies de acordo com esta política. Pode revogar o consentimento a qualquer momento através das definições do browser.",
  },
  {
    title: "6. Actualizações",
    content:
      "Esta Política de Cookies pode ser actualizada periodicamente. Recomendamos que a reveja regularmente para se manter informado sobre a forma como utilizamos cookies.",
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

export default function CookiesPage() {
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
            Política de <span className="text-[#ea1616]">Cookies</span>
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
