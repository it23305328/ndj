import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { LotusDivider } from "./Ornament";

export default function Hero() {
  const { couple, dateDisplay, heroImage } = weddingData;

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 pt-16 pb-12 overflow-hidden bg-[#FAF6ED] paper-texture"
    >
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Editorial Typography Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 text-center lg:text-left order-2 lg:order-1"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#641D2D] font-medium">
            {couple.heroTagline}
          </p>

          <h1
            className="mt-4 text-4xl sm:text-5xl md:text-6xl font-semibold text-[#292321] leading-tight"
            style={{ fontFamily: "var(--font-sinhala)" }}
          >
            {couple.groomSinhala}
            <span className="mx-3 text-[#C6A15B] font-serif italic font-normal">&amp;</span>
            {couple.brideSinhala}
          </h1>

          <p className="mt-3 font-serif text-2xl sm:text-3xl italic text-[#5C524E]">
            {couple.groomEnglish} &amp; {couple.brideEnglish}
          </p>

          <LotusDivider className="my-6 lg:justify-start" />

          <div className="inline-block border-y border-[#C6A15B]/50 py-3 px-1">
            <p className="text-sm sm:text-base tracking-[0.16em] uppercase text-[#292321]">
              {dateDisplay.fullDate}
            </p>
          </div>
        </motion.div>

        {/* Cinematic Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 order-1 lg:order-2 flex justify-center"
        >
          <div className="relative w-full max-w-md aspect-[4/5] p-3 border border-[#C6A15B]/60 bg-[#E9DDC8]/30 shadow-[0_24px_60px_rgba(41,35,33,0.1)]">
            <div className="w-full h-full overflow-hidden bg-[#E9DDC8]">
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll-down indicator */}
      <motion.a
        href="#invitation"
        aria-label="Scroll to invitation message"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="mt-10 inline-flex flex-col items-center gap-1 text-xs uppercase tracking-[0.25em] text-[#641D2D]/80 hover:text-[#641D2D] transition-colors"
      >
        <span>Scroll</span>
        <ChevronDown className="w-4 h-4 text-[#C6A15B]" />
      </motion.a>
    </section>
  );
}
