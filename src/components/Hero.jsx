import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { CornerFlourish, LotusDivider } from "./Ornament";

export default function Hero() {
  const { couple, heroImage } = weddingData;
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  return (
    <section
      id="hero"
      className="relative min-h-[94vh] flex flex-col items-center justify-center px-4 pt-16 pb-14 overflow-hidden bg-[#FCF9F2] paper-texture"
    >
      {/* Subtle ambient luxury gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(180,140,67,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(227,207,163,0.18),transparent_55%)]"
      />

      <div className="relative z-10 max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Editorial Typography Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 text-center lg:text-left order-2 lg:order-1"
        >
          <p
            className="text-2xl sm:text-3xl text-[#7A5C22]"
            style={{ fontFamily: lang === "si" ? "var(--font-sinhala)" : "var(--font-script)" }}
          >
            {t.tagline}
          </p>

          <h1
            className="mt-3 text-4xl sm:text-5xl md:text-6xl font-semibold text-[#2E261C] leading-tight"
            style={{ fontFamily: "var(--font-sinhala)" }}
          >
            {couple.groomSinhala}
            <span className="mx-3 text-[#B48C43] font-serif italic font-normal">&amp;</span>
            {couple.brideSinhala}
          </h1>

          <p className="mt-3 font-serif text-2xl sm:text-3xl italic text-[#7D6E58]">
            {couple.groomEnglish} &amp; {couple.brideEnglish}
          </p>

          <LotusDivider className="my-6 lg:justify-start" />

          <div className="mt-4 w-full max-w-sm mx-auto lg:mx-0 text-center rounded-2xl border border-[#B48C43]/30 bg-[#F5EFE2]/55 backdrop-blur-sm px-6 py-5 shadow-[0_12px_36px_-10px_rgba(77,57,21,0.08)]">
            <p className="font-serif text-base sm:text-lg tracking-[0.45em] text-[#7A5C22] font-medium pl-[0.45em]">
              2027
            </p>

            <div className="mt-3 grid grid-cols-3 items-center gap-3">
              <div className="border-y border-[#B48C43]/45 py-2">
                <p
                  className="text-sm sm:text-base text-[#2E261C]"
                  style={{ fontFamily: lang === "si" ? "var(--font-sinhala)" : "var(--font-serif)" }}
                >
                  {lang === "si" ? "ජනවාරි" : "January"}
                </p>
              </div>

              <div className="py-1">
                <span className="font-serif text-4xl sm:text-5xl font-semibold text-[#7A5C22] leading-none">
                  24
                </span>
              </div>

              <div className="border-y border-[#B48C43]/45 py-2">
                <p
                  className="text-sm sm:text-base text-[#2E261C]"
                  style={{ fontFamily: lang === "si" ? "var(--font-sinhala)" : "var(--font-serif)" }}
                >
                  {lang === "si" ? "ඉරිදා" : "Sunday"}
                </p>
              </div>
            </div>

            <p className="mt-3.5 text-xs sm:text-sm tracking-[0.12em] text-[#7D6E58]">
              {lang === "si" ? "[සුබ මොහොත – පසුව දැනුම් දෙනු ලැබේ]" : "[Time – To Be Announced]"}
            </p>
          </div>
        </motion.div>

        {/* Cinematic Portrait Column with Modern Arched Gold Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 order-1 lg:order-2 flex justify-center"
        >
          <div className="relative w-full max-w-[400px] aspect-[4/5] p-3 rounded-t-[200px] rounded-b-2xl border border-[#B48C43]/55 bg-[#F5EFE2]/70 ring-1 ring-[#B48C43]/25 ring-offset-8 ring-offset-[#FCF9F2] shadow-[0_32px_80px_-14px_rgba(77,57,21,0.18)]">
            <CornerFlourish className="absolute -bottom-2 -left-2 -rotate-90" />
            <CornerFlourish className="absolute -bottom-2 -right-2 rotate-180" />
            <div className="relative w-full h-full overflow-hidden rounded-t-[190px] rounded-b-xl bg-[#F5EFE2]">
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2E261C]/15 via-transparent to-transparent" />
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
        className="mt-10 inline-flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.28em] text-[#7A5C22]/80 hover:text-[#7A5C22] transition-colors"
      >
        <span>{t.scroll}</span>
        <ChevronDown className="w-4 h-4 text-[#B48C43]" />
      </motion.a>
    </section>
  );
}
