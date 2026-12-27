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
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 pt-14 pb-12 overflow-hidden bg-[#FCF9F2] paper-texture"
    >
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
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

          <div className="mt-2 w-full max-w-sm mx-auto lg:mx-0 text-center">
            <p className="font-serif text-lg sm:text-xl tracking-[0.45em] text-[#7A5C22] font-medium pl-[0.45em]">
              2027
            </p>

            <div className="mt-3 grid grid-cols-3 items-center gap-3">
              <div className="border-y border-[#B48C43]/65 py-2.5">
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

              <div className="border-y border-[#B48C43]/65 py-2.5">
                <p
                  className="text-sm sm:text-base text-[#2E261C]"
                  style={{ fontFamily: lang === "si" ? "var(--font-sinhala)" : "var(--font-serif)" }}
                >
                  {lang === "si" ? "ඉරිදා" : "Sunday"}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs sm:text-sm tracking-[0.12em] text-[#7D6E58]">
              {lang === "si" ? "[සුබ මොහොත – පසුව දැනුම් දෙනු ලැබේ]" : "[Time – To Be Announced]"}
            </p>
          </div>
        </motion.div>

        {/* Cinematic Portrait Column with Ornamental Gold Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 order-1 lg:order-2 flex justify-center"
        >
          <div className="relative w-full max-w-md aspect-[4/5] p-3.5 border border-[#B48C43]/65 bg-[#F5EFE2]/50 shadow-[0_24px_60px_rgba(48,41,35,0.1)]">
            <CornerFlourish className="absolute -top-2 -left-2" />
            <CornerFlourish className="absolute -bottom-2 -right-2 rotate-180" />
            <div className="w-full h-full overflow-hidden bg-[#F5EFE2]">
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
        className="mt-10 inline-flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.28em] text-[#7A5C22]/80 hover:text-[#7A5C22] transition-colors"
      >
        <span>{t.scroll}</span>
        <ChevronDown className="w-4 h-4 text-[#B48C43]" />
      </motion.a>
    </section>
  );
}
