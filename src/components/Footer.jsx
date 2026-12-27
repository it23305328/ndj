import React from "react";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { LotusDivider } from "./Ornament";

export default function Footer() {
  const { couple } = weddingData;
  const { lang } = useLanguage();
  const t = translations[lang].footer;

  return (
    <footer className="bg-[#7A5C22] text-[#FCF9F2] py-16 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <LotusDivider className="mb-6" />

        <h2
          className="text-3xl sm:text-4xl font-semibold"
          style={{ fontFamily: "var(--font-sinhala)" }}
        >
          {couple.groomSinhala} &amp; {couple.brideSinhala}
        </h2>

        <p className="mt-2 font-serif italic text-lg text-[#E3CFA3]">
          {couple.groomEnglish} &amp; {couple.brideEnglish}
        </p>

        <p className="mt-5 text-sm sm:text-base text-[#FCF9F2]/85 max-w-xl mx-auto leading-relaxed">
          {t.thankYou}
        </p>

        <p className="mt-6 text-xs uppercase tracking-[0.24em] text-[#B48C43]">
          {t.date}
        </p>

        <div className="mt-10 pt-6 border-t border-[#B48C43]/30 text-xs text-[#FCF9F2]/70">
          {t.copyright}
        </div>
      </div>
    </footer>
  );
}
