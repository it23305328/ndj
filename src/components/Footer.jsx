import React from "react";
import { weddingData } from "../data/weddingData";
import { LotusDivider } from "./Ornament";

export default function Footer() {
  const { couple, dateDisplay, footer } = weddingData;

  return (
    <footer className="bg-[#641D2D] text-[#FAF6ED] py-16 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <LotusDivider className="mb-6" />

        <h2
          className="text-3xl sm:text-4xl font-semibold"
          style={{ fontFamily: "var(--font-sinhala)" }}
        >
          {couple.groomSinhala} &amp; {couple.brideSinhala}
        </h2>

        <p className="mt-2 font-serif italic text-lg text-[#E9DDC8]">
          {couple.groomEnglish} &amp; {couple.brideEnglish}
        </p>

        <p className="mt-5 text-sm sm:text-base text-[#FAF6ED]/85 max-w-xl mx-auto leading-relaxed">
          {footer.thankYouMessage}
        </p>

        <p className="mt-6 text-xs uppercase tracking-[0.24em] text-[#C6A15B]">
          {dateDisplay.fullDate}
        </p>

        <div className="mt-10 pt-6 border-t border-[#C6A15B]/30 text-xs text-[#FAF6ED]/70">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
}
