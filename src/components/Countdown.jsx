import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";
import { useCountdown } from "../hooks/useCountdown";
import { LotusDivider } from "./Ornament";

function TimeUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center px-3 sm:px-6 py-4 border border-[#C6A15B]/45 bg-[#FAF6ED] min-w-[74px] sm:min-w-[104px]">
      <span className="font-serif text-3xl sm:text-5xl font-semibold text-[#641D2D] tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#5C524E]">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const { isConfigured, isReached, days, hours, minutes, seconds } = useCountdown(
    weddingData.weddingDateISO
  );

  return (
    <section id="countdown" className="py-20 px-4 bg-[#FAF6ED] paper-texture">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="text-xs uppercase tracking-[0.28em] text-[#641D2D]">
          Counting Down To Forever
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#292321]">
          The Auspicious Day
        </h2>

        <LotusDivider className="my-6" />

        {!isConfigured ? (
          <div className="inline-block border border-[#C6A15B]/50 bg-[#E9DDC8]/30 px-6 py-5 text-sm sm:text-base text-[#5C524E]">
            <p className="font-serif text-lg text-[#292321]">
              {weddingData.dateDisplay.fullDate}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#641D2D]">
              Countdown will activate once the wedding date is confirmed
            </p>
          </div>
        ) : isReached ? (
          <div className="inline-block border border-[#C6A15B]/60 bg-[#641D2D] px-8 py-6 text-[#FAF6ED]">
            <p className="font-serif text-2xl sm:text-3xl italic">
              The Wedding Day Has Arrived
            </p>
          </div>
        ) : (
          <div
            className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-5"
            aria-live="polite"
          >
            <TimeUnit value={days} label="Days" />
            <TimeUnit value={hours} label="Hours" />
            <TimeUnit value={minutes} label="Minutes" />
            <TimeUnit value={seconds} label="Seconds" />
          </div>
        )}
      </motion.div>
    </section>
  );
}
