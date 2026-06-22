"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("afk_cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("afk_cookie_consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("afk_cookie_consent", "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[999] w-[calc(100%-2.5rem)] max-w-[720px]"
        >
          <div className="rounded-2xl bg-[#111111] border border-white/8 px-6 py-5 shadow-2xl shadow-black/40 backdrop-blur-sm flex flex-col sm:flex-row sm:items-center gap-5">

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className="text-[0.85rem] font-semibold text-white mb-1">
                Utilizamos cookies 🍪
              </p>
              <p className="text-[0.75rem] text-white/50 leading-relaxed">
                Usamos cookies para melhorar a sua experiência. Ao continuar, aceita a nossa{" "}
                <Link href="/privacidade" className="text-[#ea1616] hover:underline">Política de Privacidade</Link>
                {" "}e{" "}
                <Link href="/cookies" className="text-[#ea1616] hover:underline">Política de Cookies</Link>.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 shrink-0">
              <motion.button
                onClick={decline}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="h-10 px-5 rounded-xl border border-white/10 text-[0.72rem] font-bold uppercase tracking-wider text-white/50 hover:text-white hover:border-white/20 transition-colors"
              >
                Recusar
              </motion.button>
              <motion.button
                onClick={accept}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="h-10 px-6 rounded-xl bg-[#ea1616] text-[0.72rem] font-bold uppercase tracking-wider text-white shadow-lg shadow-[#ea1616]/30 hover:bg-[#c91010] transition-colors"
              >
                Aceitar
              </motion.button>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
