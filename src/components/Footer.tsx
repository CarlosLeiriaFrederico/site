"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Instagram = ({ size = 18, strokeWidth = 1.5 }: { size?: number; strokeWidth?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Linkedin = ({ size = 18, strokeWidth = 1.5 }: { size?: number; strokeWidth?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const Facebook = ({ size = 18, strokeWidth = 1.5 }: { size?: number; strokeWidth?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const footerLinks = [
  {
    title: "Navegação",
    links: [
      { name: "Início", href: "/" },
      { name: "Sobre Nós", href: "/#sobre" },
      { name: "Serviços", href: "/#servicos" },
      { name: "Contactos", href: "/contacto" },
    ],
  },
  {
    title: "Serviços",
    links: [
      { name: "Desenvolvimento", href: "#servicos" },
      { name: "Consultoria TI", href: "#servicos" },
      { name: "Cibersegurança", href: "#servicos" },
      { name: "Inteligência Artificial", href: "#servicos" },
    ],
  },
];

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

const contactItems = [
  { icon: Mail, label: "afkdigitalsolucoes@gmail.com", href: "mailto:afkdigitalsolucoes@gmail.com" },
  { icon: Phone, label: "+244 951 182 989", href: "tel:+244951182989" },
  { icon: MapPin, label: "Avenida Portugal (Caála), Huambo", href: null },
];

// stagger container
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Footer() {
  return (
    <footer className="relative bg-[#f2f2f0] pt-24 pb-12 text-[#111111] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />

      <div className="mx-auto w-full max-w-[1600px] px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">

          {/* Brand */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-1"
          >
            <motion.div variants={fadeUp} className="relative h-32 w-32 mb-6">
              <Image src="/icone.png" alt="AFK Digital" fill className="object-contain" />
            </motion.div>
            <motion.p variants={fadeUp} className="mt-8 text-[0.9rem] leading-relaxed text-black/60 max-w-[280px]">
              Transformando negócios através de tecnologia de ponta, inovação constante e compromisso com a excelência.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -4, color: "#ea1616" }}
                  whileTap={{ scale: 0.92 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/50 text-black/60 transition-all hover:border-[#ea1616]/30 hover:shadow-lg hover:shadow-[#ea1616]/10"
                  aria-label={social.label}
                >
                  <social.icon size={18} strokeWidth={1.5} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Links */}
          {footerLinks.map((section) => (
            <motion.div
              key={section.title}
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.h4 variants={fadeUp} className="text-[0.65rem] font-black uppercase tracking-[0.3em] text-[#ea1616] mb-8">
                {section.title}
              </motion.h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <motion.li key={link.name} variants={fadeLeft}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-2 text-[0.85rem] font-bold text-black/50 transition-all hover:text-black"
                    >
                      <span className="h-px w-0 bg-[#ea1616] transition-all group-hover:w-3" />
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact + Newsletter */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.h4 variants={fadeUp} className="text-[0.65rem] font-black uppercase tracking-[0.3em] text-[#ea1616] mb-8">
              Fale Connosco
            </motion.h4>

            <div className="space-y-5">
              {contactItems.map(({ icon: Icon, label, href }) => {
                const inner = (
                  <>
                    <motion.div
                      whileHover={{ scale: 1.1, borderColor: "rgba(234,22,22,0.3)", color: "#ea1616" }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-black/5 shadow-sm transition-all"
                    >
                      <Icon size={18} strokeWidth={1.5} />
                    </motion.div>
                    <span className="text-[0.85rem] font-bold text-black/60 group-hover:text-black transition-colors">
                      {label}
                    </span>
                  </>
                );
                return (
                  <motion.div key={label} variants={fadeLeft}>
                    {href ? (
                      <a href={href} className="group flex items-center gap-4">{inner}</a>
                    ) : (
                      <div className="group flex items-center gap-4">{inner}</div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Newsletter */}
            <motion.div variants={fadeUp} className="mt-10 pt-8 border-t border-black/5">
              <p className="text-[0.7rem] font-bold uppercase tracking-wider text-black/40 mb-4">Newsletter</p>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  className="w-full h-12 pl-4 pr-12 rounded-xl bg-white border border-black/5 text-[0.8rem] focus:outline-none focus:border-[#ea1616]/30 transition-all shadow-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  className="absolute right-1 top-1 h-10 w-10 flex items-center justify-center rounded-lg bg-[#ea1616] text-white hover:bg-black transition-colors shadow-lg shadow-[#ea1616]/20"
                >
                  <Send size={16} />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="pt-12 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-[0.75rem] font-medium text-black/40">
            © 2026 <span className="text-black font-bold">AFK DIGITAL</span>. Todos os direitos reservados.
          </p>
          <div className="flex gap-8">
            {["Privacidade", "Termos", "Cookies"].map((item) => (
              <motion.div key={item} whileHover={{ y: -2 }}>
                <Link
                  href={`/${item.toLowerCase()}`}
                  className="text-[0.7rem] font-bold uppercase tracking-widest text-black/40 hover:text-black transition-colors"
                >
                  {item}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#ea1616]/5 blur-[120px] pointer-events-none" />
    </footer>
  );
}
