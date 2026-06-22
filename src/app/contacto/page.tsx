"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageSquare,
  Globe,
  ArrowRight
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CircuitBackground from "@/components/CircuitBackground";

const contactDetails = [
  {
    icon: Mail,
    title: "E-mail",
    value: "afkdigitalsolucoes@gmail.com",
    href: "mailto:afkdigitalsolucoes@gmail.com",
    desc: "Nossa equipa responde em até 24h úteis."
  },
  {
    icon: Phone,
    title: "Telefone",
    value: "+244 951 182 989",
    href: "tel:+244951182989",
    desc: "Segunda a Sexta, das 8h às 18h."
  },
  {
    icon: MapPin,
    title: "Escritório",
    value: "Avenida Portugal (Caála)",
    href: "#",
    desc: "Huambo, Angola"
  }
];

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-[#f8f8f6] text-[#111111]">
      <div className="relative z-10">
        <Navbar />
        
        {/* Header Section - More compact */}
        <section className="pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="mx-auto w-full max-w-[1600px] px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-[800px]"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#ea1616]" />
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-[#ea1616]">Vamos conversar</span>
              </div>
              <h1 className="text-[2.8rem] md:text-[3.8rem] lg:text-[4.8rem] font-black uppercase leading-[0.95] tracking-tight mb-6">
                Entre em <span className="text-[#ea1616]">Contacto</span>
              </h1>
              <p className="text-[0.95rem] md:text-[1.05rem] leading-relaxed text-black/50 font-medium max-w-[500px]">
                Estamos prontos para ouvir sobre o seu próximo grande projeto ou desafio tecnológico.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Simplified Form & Info Section */}
        <section className="pb-24">
          <div className="mx-auto w-full max-w-[1600px] px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Minimalist Form (Left) */}
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="p-8 md:p-10 rounded-3xl bg-white border border-black/5 shadow-sm"
                >
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-[0.65rem] font-bold uppercase tracking-widest text-black/40 ml-1">Nome</label>
                        <input 
                          type="text" 
                          placeholder="Seu nome" 
                          className="w-full h-12 px-4 rounded-xl bg-[#f5f5f3] border border-transparent focus:border-[#ea1616]/20 focus:bg-white outline-none transition-all text-[0.9rem]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[0.65rem] font-bold uppercase tracking-widest text-black/40 ml-1">E-mail</label>
                        <input 
                          type="email" 
                          placeholder="seu@email.com" 
                          className="w-full h-12 px-4 rounded-xl bg-[#f5f5f3] border border-transparent focus:border-[#ea1616]/20 focus:bg-white outline-none transition-all text-[0.9rem]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[0.65rem] font-bold uppercase tracking-widest text-black/40 ml-1">Mensagem</label>
                      <textarea 
                        rows={4} 
                        placeholder="Como podemos ajudar?" 
                        className="w-full p-4 rounded-xl bg-[#f5f5f3] border border-transparent focus:border-[#ea1616]/20 focus:bg-white outline-none transition-all text-[0.9rem] resize-none"
                      ></textarea>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full h-14 bg-[#ea1616] text-white rounded-xl font-bold uppercase tracking-[0.15em] text-[0.8rem] flex items-center justify-center gap-2 hover:bg-black transition-all duration-300 shadow-lg shadow-[#ea1616]/10"
                    >
                      Enviar agora
                      <Send size={16} />
                    </motion.button>
                  </form>
                </motion.div>
              </div>

              {/* Clean Info (Right) */}
              <div className="lg:col-span-5 flex flex-col justify-center gap-8">
                {contactDetails.map((detail, index) => (
                  <motion.a
                    key={detail.title}
                    href={detail.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-5 group"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white border border-black/5 text-[#ea1616] group-hover:bg-[#ea1616] group-hover:text-white transition-all duration-300">
                      <detail.icon size={20} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-[0.6rem] font-black uppercase tracking-[0.2em] text-[#ea1616] mb-1">
                        {detail.title}
                      </h3>
                      <p className="text-[1rem] font-bold text-black/80 group-hover:text-[#ea1616] transition-colors">
                        {detail.value}
                      </p>
                      <p className="text-[0.8rem] text-black/40 font-medium">
                        {detail.desc}
                      </p>
                    </div>
                  </motion.a>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-4 p-6 rounded-2xl bg-black/5 border border-black/5"
                >
                  <p className="text-[0.75rem] font-bold text-black/60 mb-4 uppercase tracking-wider">Redes Sociais</p>
                  <div className="flex gap-3">
                    {["LinkedIn", "Instagram", "Facebook"].map(social => (
                      <button key={social} className="text-[0.65rem] font-bold uppercase tracking-widest px-4 py-2 bg-white border border-black/5 rounded-lg hover:border-[#ea1616]/30 hover:text-[#ea1616] transition-all shadow-sm">
                        {social}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
