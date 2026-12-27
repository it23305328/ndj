import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { CornerFlourish, LotusDivider, LotusMandala } from "./Ornament";

export default function OpeningScreen({ onOpen }) {
  const { couple } = weddingData;
  const { lang } = useLanguage();
  const t = translations[lang].opening;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#FCF9F2] paper-texture p-0 sm:px-4 sm:py-6 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Opening Screen"
    >
      {/* Subtle ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,140,67,0.14),transparent_65%)]"
      />

      {/* Subtle watermarked Lotus Mandala in background */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute opacity-[0.07]"
        aria-hidden="true"
      >
        <LotusMandala className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col justify-center w-full h-full sm:h-auto sm:max-w-lg sm:rounded-2xl sm:border border-[#B48C43]/55 bg-[#FCF9F2]/95 p-6 sm:p-12 text-center sm:ring-1 sm:ring-[#B48C43]/25 sm:ring-offset-8 sm:ring-offset-[#FCF9F2] sm:shadow-[0_32px_80px_-14px_rgba(77,57,21,0.18)]"
      >
        {/* Inner hairline frame */}
        <div className="pointer-events-none absolute inset-3 sm:rounded-xl border border-[#E3CFA3]/80" />

        {/* Four corner flourishes */}
        <CornerFlourish className="absolute top-3 left-3" />
        <CornerFlourish className="absolute top-3 right-3 rotate-90" />
        <CornerFlourish className="absolute bottom-3 left-3 -rotate-90" />
        <CornerFlourish className="absolute bottom-3 right-3 rotate-180" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C89D54]/15 to-[#8C6D2E]/10 border border-[#B48C43]/40 flex items-center justify-center mb-4 shadow-sm">
            <LotusMandala className="w-11 h-11" />
          </div>

          <p className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#7A5C22] font-medium">
            {t.subtitle}
          </p>

          <LotusDivider className="my-4" />

          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#2E261C] leading-snug"
            style={{ fontFamily: "var(--font-sinhala)" }}
          >
            {couple.groomSinhala}
            <span className="mx-3 text-[#B48C43] font-serif italic font-normal">&amp;</span>
            {couple.brideSinhala}
          </h1>

          <p className="mt-2.5 text-xs sm:text-sm tracking-[0.24em] uppercase text-[#7D6E58]">
            {couple.groomEnglish} &amp; {couple.brideEnglish}
          </p>

          <div className="my-5 h-[1px] w-16 bg-[#B48C43]/60" />

          <p
            className="text-2xl sm:text-3xl text-[#7A5C22]"
            style={{ fontFamily: lang === "si" ? "var(--font-sinhala)" : "var(--font-script)" }}
          >
            {t.heading}
          </p>

          <motion.button
            type="button"
            onClick={onOpen}
            animate={{
              scale: [1, 1.03, 1],
              boxShadow: [
                "0 10px 28px rgba(122,92,34,0.28)",
                "0 14px 36px rgba(180,140,67,0.48)",
                "0 10px 28px rgba(122,92,34,0.28)",
              ],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#B48C43] to-[#8C6D2E] px-9 py-3.5 text-xs sm:text-sm uppercase tracking-[0.24em] text-[#FCF9F2] transition-opacity duration-300 hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B48C43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF9F2] cursor-pointer"
          >
            {t.button}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
