import React from "react";
import { Phone } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { LotusDivider } from "./Ornament";

export default function Footer() {
  const { couple, contact } = weddingData;
  const { lang } = useLanguage();
  const t = translations[lang].footer;

  const groomPhone = contact?.groomFamilyPhone?.replace(/[^+\d]/g, "") || "";
  const bridePhone = contact?.brideFamilyPhone?.replace(/[^+\d]/g, "") || "";

  return (
    <footer className="bg-[#7A5C22] text-[#FCF9F2] py-16 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-[#E3CFA3]">
          SAVE THE DATE
        </p>

        <p className="mt-2 font-serif text-4xl sm:text-5xl font-semibold tracking-[0.12em] text-[#FCF9F2]">
          24 . 01 . 27
        </p>

        <p className="mt-3 text-sm sm:text-base text-[#FCF9F2]/85 max-w-xl mx-auto leading-relaxed">
          {t.thankYou}
        </p>

        <LotusDivider className="my-7" />

        <h2
          className="text-3xl sm:text-4xl font-semibold"
          style={{ fontFamily: "var(--font-sinhala)" }}
        >
          {couple.groomSinhala}{" "}
          <span className="font-normal text-[#E3CFA3]">සහ</span>{" "}
          {couple.brideSinhala}
        </h2>

        <p className="mt-2 font-serif italic text-lg text-[#E3CFA3]">
          {couple.groomEnglish} &amp; {couple.brideEnglish}
        </p>

        {/* Two pill-shaped call buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={groomPhone ? `tel:${groomPhone}` : "#"}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#E3CFA3]/50 bg-[#FCF9F2]/10 px-6 py-3 text-sm text-[#FCF9F2] backdrop-blur-sm transition-colors hover:bg-[#FCF9F2]/20"
            style={lang === "si" ? { fontFamily: "var(--font-sinhala)" } : undefined}
          >
            <Phone className="w-4 h-4 text-[#E3CFA3]" />
            <span>{lang === "si" ? couple.groomSinhala : couple.groomEnglish}</span>
          </a>

          <a
            href={bridePhone ? `tel:${bridePhone}` : "#"}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#E3CFA3]/50 bg-[#FCF9F2]/10 px-6 py-3 text-sm text-[#FCF9F2] backdrop-blur-sm transition-colors hover:bg-[#FCF9F2]/20"
            style={lang === "si" ? { fontFamily: "var(--font-sinhala)" } : undefined}
          >
            <Phone className="w-4 h-4 text-[#E3CFA3]" />
            <span>{lang === "si" ? couple.brideSinhala : couple.brideEnglish}</span>
          </a>
        </div>

        <div className="mt-12 pt-6 border-t border-[#B48C43]/30 text-xs text-[#FCF9F2]/70">
          {t.copyright}
        </div>
      </div>
    </footer>
  );
}
