"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaWhatsapp } from "react-icons/fa";

const navLinks = [
  { name: "Início", href: "/" },
  { name: "Serviços", href: "/#servicos" },
  { name: "Sobre", href: "/#sobre" },
  { name: "Contactos", href: "/contacto" },
];

const socialLinks = [
  { icon: FaInstagram, href: "https://www.instagram.com/afkdigitall/", label: "Instagram" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaFacebookF, href: "https://www.facebook.com/afkdigitall/", label: "Facebook" },
  { icon: FaWhatsapp, href: "https://wa.me", label: "WhatsApp" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-xl py-3 shadow-[0_2px_30px_rgba(0,0,0,0.08)] border-b border-black/5"
          : "bg-transparent py-4 md:py-5"
      }`}>
        <div className="mx-auto px-5 md:px-12 lg:px-16 flex justify-between items-center w-full max-w-[1920px]">

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo-afk.png"
              alt="AFK Digital"
              width={120}
              height={44}
              className="object-contain mix-blend-multiply"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-[0.78rem] font-bold uppercase tracking-[0.18em] text-black/60 hover:text-[#ea1616] transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-4 right-4 h-px bg-[#ea1616] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            ))}

            <span className="mx-3 h-5 w-px bg-black/15" />

            {socialLinks.map(({ icon: Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center w-8 h-8 rounded-full text-black/40 hover:text-[#ea1616] hover:bg-[#ea1616]/8 transition-all duration-300"
              >
                <Icon size={14} />
              </Link>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-black/5 active:bg-black/10 transition-colors touch-manipulation"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu — app style */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-40 bg-white flex flex-col md:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-4 pb-4 border-b border-black/5">
              <Image src="/logo-afk.png" alt="AFK Digital" width={110} height={40} className="object-contain mix-blend-multiply" />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-black/5 active:bg-black/10 touch-manipulation"
                aria-label="Fechar"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links — large tap targets */}
            <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between py-4 px-2 text-[1.1rem] font-black uppercase tracking-[0.15em] text-black/80 border-b border-black/5 active:text-[#ea1616] transition-colors touch-manipulation"
                  >
                    <span>{link.name}</span>
                    <span className="text-[#ea1616] text-lg">→</span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom — social + contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="px-5 pb-10 pt-6 border-t border-black/5"
            >
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-black/30 mb-4">Redes Sociais</p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center w-12 h-12 rounded-2xl bg-black/5 text-black/50 active:bg-[#ea1616] active:text-white transition-all touch-manipulation"
                  >
                    <Icon size={18} />
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
