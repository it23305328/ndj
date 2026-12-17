import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";
import { LotusDivider } from "./Ornament";

export default function InvitationMessage() {
  const { couple, invitation } = weddingData;

  return (
    <section
      id="invitation"
      className="py-20 sm:py-28 px-4 bg-[#E9DDC8]/35 border-y border-[#C6A15B]/30"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto text-center"
      >
        <p
          className="text-sm sm:text-base text-[#641D2D] leading-relaxed"
          style={{ fontFamily: "var(--font-sinhala)" }}
        >
          {invitation.sinhalaBlessing}
        </p>

        <LotusDivider className="my-6" />

        <h2
          className="text-3xl sm:text-4xl font-semibold text-[#292321]"
          style={{ fontFamily: "var(--font-sinhala)" }}
        >
          {couple.groomSinhala} &amp; {couple.brideSinhala}
        </h2>

        <p className="mt-6 font-serif text-xl sm:text-2xl md:text-3xl leading-relaxed text-[#292321] italic">
          &ldquo;{invitation.englishMessage}&rdquo;
        </p>

        <p className="mt-6 text-sm sm:text-base text-[#5C524E] max-w-xl mx-auto">
          {invitation.parentsNote}
        </p>
      </motion.div>
    </section>
  );
}
