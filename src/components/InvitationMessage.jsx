import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { LotusDivider, LotusMandala } from "./Ornament";

export default function InvitationMessage() {
  const { couple, invitation } = weddingData;
  const { lang } = useLanguage();
  const t = translations[lang].invitation;

  return (
    <section
      id="invitation"
      className="py-20 sm:py-28 px-4 bg-[#F5EFE2]/65 border-y border-[#E3CFA3]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto text-center"
      >
        <LotusMandala className="w-14 h-14 mx-auto mb-5 opacity-85" />

        <p
          className="text-sm sm:text-base text-[#7A5C22] leading-relaxed"
          style={{ fontFamily: "var(--font-sinhala)" }}
        >
          {invitation.sinhalaBlessing}
        </p>

        <LotusDivider className="my-6" />

        <h2
          className="text-3xl sm:text-4xl font-semibold text-[#2E261C]"
          style={{ fontFamily: "var(--font-sinhala)" }}
        >
          {couple.groomSinhala} &amp; {couple.brideSinhala}
        </h2>

        <p
          className="mt-6 font-serif text-xl sm:text-2xl md:text-3xl leading-relaxed text-[#2E261C] italic"
          style={lang === "si" ? { fontFamily: "var(--font-sinhala)", fontStyle: "normal" } : undefined}
        >
          &ldquo;{t.message}&rdquo;
        </p>

        <p className="mt-6 text-sm sm:text-base text-[#7D6E58] max-w-xl mx-auto">
          {t.parentsNote}
        </p>
      </motion.div>
    </section>
  );
}
