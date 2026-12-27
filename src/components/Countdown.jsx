import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { useCountdown } from "../hooks/useCountdown";
import { LotusDivider } from "./Ornament";

function TimeUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E3CFA3] bg-[#FCF9F2]/90 px-4 sm:px-7 py-5 sm:py-6 min-w-[74px] sm:min-w-[112px] shadow-[0_8px_24px_rgba(180,140,67,0.08)]">
      <span className="font-serif text-3xl sm:text-5xl font-semibold text-[#7A5C22] tabular-nums leading-none">
        {String(value).padStart(2, "0")}
      </span>
      <span className="my-2.5 h-[1px] w-7 sm:w-9 bg-[#E3CFA3]" aria-hidden="true" />
      <span className="text-[11px] sm:text-xs text-[#7D6E58] tracking-[0.08em]">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const { isConfigured, isReached, days, hours, minutes, seconds } = useCountdown(
    weddingData.weddingDateISO
  );
  const { lang } = useLanguage();
  const t = translations[lang].countdown;

  return (
    <section
      id="countdown"
      className="py-20 sm:py-24 px-4 bg-[#F5EFE2]/65 border-y border-[#E3CFA3]/70 paper-texture"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2
          className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#7A5C22] leading-snug"
          style={lang === "si" ? { fontFamily: "var(--font-sinhala)" } : undefined}
        >
          {lang === "si"
            ? "සුබ මොහොත උදා වන තුරු"
            : "Counting down to the auspicious moment"}
        </h2>

        <LotusDivider className="my-6" />

        {!isConfigured ? (
          <div className="inline-block border-y border-[#B48C43]/55 px-6 py-4 text-sm sm:text-base text-[#7D6E58]">
            <p className="font-serif text-lg text-[#2E261C]">
              {weddingData.dateDisplay.fullDate}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#7A5C22]">
              Countdown will activate once the wedding date is confirmed
            </p>
          </div>
        ) : isReached ? (
          <div className="inline-block border-y border-[#B48C43]/70 px-8 py-5 text-[#7A5C22]">
            <p className="font-serif text-2xl sm:text-3xl italic">{t.reached}</p>
          </div>
        ) : (
          <div
            className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-5 max-w-xl mx-auto"
            aria-live="polite"
          >
            <TimeUnit value={days} label={t.days} />
            <TimeUnit value={hours} label={t.hours} />
            <TimeUnit value={minutes} label={t.minutes} />
            <TimeUnit value={seconds} label={t.seconds} />
          </div>
        )}

        <p className="mt-8 font-serif text-sm sm:text-base text-[#7D6E58] tracking-[0.06em]">
          {lang === "si" ? "2027 ජනවාරි 24 ඉරිදා" : "2027 January 24 Sunday"}
        </p>
      </motion.div>
    </section>
  );
}
