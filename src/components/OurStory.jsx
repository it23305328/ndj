import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { CornerFlourish, LotusDivider } from "./Ornament";

export default function OurStory() {
  const { story, storyImage } = weddingData;
  const { lang } = useLanguage();
  const t = translations[lang].story;

  return (
    <section id="story" className="py-20 sm:py-28 px-4 bg-[#FCF9F2] paper-texture">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-[#7A5C22]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl text-[#2E261C]">
            {t.heading}
          </h2>
          <LotusDivider className="my-6" />
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative p-3 border border-[#B48C43]/60 bg-[#F5EFE2]/50">
              <CornerFlourish className="absolute -top-2 -left-2" />
              <div className="aspect-[4/5] overflow-hidden bg-[#F5EFE2]">
                <img
                  src={storyImage.src}
                  alt={storyImage.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-base sm:text-lg leading-relaxed text-[#2E261C]/90 italic font-serif">
              {story.intro}
            </p>

            <div className="border-l border-[#B48C43]/60 pl-6 space-y-6">
              {story.milestones.map((item) => (
                <div key={item.id} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#7A5C22] ring-4 ring-[#FCF9F2]"
                    aria-hidden="true"
                  />
                  <p className="text-xs uppercase tracking-[0.22em] text-[#7A5C22]">
                    {item.date}
                  </p>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl text-[#2E261C]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-[#7D6E58]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
