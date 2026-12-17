import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";
import { LotusDivider } from "./Ornament";

export default function OurStory() {
  const { story, storyImage } = weddingData;

  return (
    <section id="story" className="py-20 sm:py-28 px-4 bg-[#FAF6ED] paper-texture">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-[#641D2D]">
            {story.subheading}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl text-[#292321]">
            {story.heading}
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
            <div className="p-3 border border-[#C6A15B]/55 bg-[#E9DDC8]/30">
              <div className="aspect-[4/5] overflow-hidden bg-[#E9DDC8]">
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
            <p className="text-base sm:text-lg leading-relaxed text-[#292321]/90 italic font-serif">
              {story.intro}
            </p>

            <div className="border-l border-[#C6A15B]/60 pl-6 space-y-6">
              {story.milestones.map((item) => (
                <div key={item.id} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#641D2D] ring-4 ring-[#FAF6ED]"
                    aria-hidden="true"
                  />
                  <p className="text-xs uppercase tracking-[0.22em] text-[#641D2D]">
                    {item.date}
                  </p>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl text-[#292321]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-[#5C524E]">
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
