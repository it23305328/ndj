import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";
import { CornerFlourish, LotusDivider } from "./Ornament";

export default function OpeningScreen({ onOpen }) {
  const { couple } = weddingData;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAF6ED] paper-texture px-4 py-6 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Opening Screen"
    >
      {/* Subtle floating lotus/botanical ambient accents */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-10 left-10 opacity-20 hidden sm:block"
        aria-hidden="true"
      >
        <LotusDivider />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg border border-[#C6A15B]/55 bg-[#FAF6ED]/95 p-8 sm:p-12 text-center shadow-[0_20px_60px_rgba(41,35,33,0.08)]"
      >
        {/* Inner hairline frame */}
        <div className="pointer-events-none absolute inset-2.5 border border-[#C6A15B]/30" />

        {/* Four corner flourishes */}
        <CornerFlourish className="absolute top-3 left-3" />
        <CornerFlourish className="absolute top-3 right-3 rotate-90" />
        <CornerFlourish className="absolute bottom-3 left-3 -rotate-90" />
        <CornerFlourish className="absolute bottom-3 right-3 rotate-180" />

        <div className="relative z-10 flex flex-col items-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-[#641D2D] font-medium">
            {couple.subtitle}
          </p>

          <LotusDivider className="my-5" />

          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#292321] leading-snug"
            style={{ fontFamily: "var(--font-sinhala)" }}
          >
            {couple.groomSinhala}
            <span className="mx-3 text-[#C6A15B] font-serif italic font-normal">&amp;</span>
            {couple.brideSinhala}
          </h1>

          <p className="mt-3 text-sm sm:text-base tracking-[0.2em] uppercase text-[#5C524E]">
            {couple.groomEnglish} &amp; {couple.brideEnglish}
          </p>

          <div className="my-6 h-[1px] w-16 bg-[#C6A15B]/60" />

          <p className="font-serif text-xl sm:text-2xl italic text-[#641D2D]">
            Wedding Invitation
          </p>

          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex items-center justify-center border border-[#641D2D] bg-[#641D2D] px-8 py-3.5 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#FAF6ED] transition-colors duration-300 hover:bg-[#4A1320] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6ED] cursor-pointer"
          >
            Open Invitation
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
