import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ChevronUp, ChevronDown, ChevronRight } from "lucide-react";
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
  const [calendarOpen, setCalendarOpen] = useState(true);

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${weddingData.couple.groomEnglish} & ${weddingData.couple.brideEnglish} Wedding`
  )}&dates=20270124T043000Z/20270124T113000Z&location=${encodeURIComponent(
    weddingData.location.venueName || ""
  )}`;

  const downloadIcs = () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "DTSTART:20270124T043000Z",
      "DTEND:20270124T113000Z",
      `SUMMARY:${weddingData.couple.groomEnglish} & ${weddingData.couple.brideEnglish} Wedding`,
      `LOCATION:${weddingData.location.venueName || ""}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wedding-save-the-date.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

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

        {/* Save the Date / Calendar Reserve Card */}
        <div className="mt-10 max-w-md mx-auto text-left rounded-2xl border border-[#E3CFA3] bg-[#FCF9F2]/95 p-4 sm:p-5 shadow-[0_14px_36px_rgba(77,57,21,0.06)]">
          <button
            type="button"
            onClick={() => setCalendarOpen((prev) => !prev)}
            className="w-full flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#C89D54] to-[#8C6D2E] text-[#FCF9F2] flex items-center justify-center shrink-0 shadow-sm">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p
                  className="text-base sm:text-lg font-semibold text-[#7A5C22]"
                  style={lang === "si" ? { fontFamily: "var(--font-sinhala)" } : undefined}
                >
                  {lang === "si" ? "දිනය සුරකින්න" : "Save the Date"}
                </p>
                <p className="text-xs text-[#7D6E58]">
                  {lang === "si" ? "ඔබගේ දින දර්ශනයට එක් කරන්න" : "Add to your calendar"}
                </p>
              </div>
            </div>
            <span className="w-8 h-8 rounded-full bg-[#F5EFE2] text-[#7A5C22] flex items-center justify-center shrink-0">
              {calendarOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {calendarOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-4 rounded-xl border border-[#E3CFA3]/80 divide-y divide-[#E3CFA3]/70 bg-[#FCF9F2]">
                  <a
                    href={googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#7A5C22] hover:bg-[#F5EFE2]/60 transition-colors"
                  >
                    <span>Google Calendar</span>
                    <ChevronRight className="w-4 h-4 text-[#B48C43]" />
                  </a>
                  <button
                    type="button"
                    onClick={downloadIcs}
                    className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#7A5C22] hover:bg-[#F5EFE2]/60 transition-colors cursor-pointer text-left"
                  >
                    <span>Apple Calendar / Outlook</span>
                    <ChevronRight className="w-4 h-4 text-[#B48C43]" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
