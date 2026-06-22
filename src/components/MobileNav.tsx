"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Layers, Info, Phone } from "lucide-react";
import { motion } from "framer-motion";

const tabs = [
  { label: "Início",    href: "/",          icon: Home },
  { label: "Serviços",  href: "/#servicos", icon: Layers },
  { label: "Sobre",     href: "/#sobre",    icon: Info },
  { label: "Contacto",  href: "/contacto",  icon: Phone },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-xl border-t border-black/8 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-around px-2 pb-safe pt-2"
        style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
        {tabs.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || (href !== "/" && pathname.startsWith(href.split("#")[0]));
          return (
            <Link
              key={label}
              href={href}
              className="flex flex-col items-center gap-1 px-4 py-1 touch-manipulation"
            >
              <motion.div
                animate={{ scale: isActive ? 1.1 : 1 }}
                className={`flex items-center justify-center w-10 h-10 rounded-2xl transition-colors duration-200 ${
                  isActive ? "bg-[#ea1616] text-white shadow-lg shadow-[#ea1616]/30" : "text-black/40"
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              </motion.div>
              <span className={`text-[0.6rem] font-bold uppercase tracking-wide transition-colors duration-200 ${
                isActive ? "text-[#ea1616]" : "text-black/35"
              }`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
