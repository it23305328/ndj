import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { LotusDivider } from "./Ornament";

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const images = weddingData.gallery;
  const { lang } = useLanguage();
  const t = translations[lang].gallery;

  const openLightbox = (index) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const showPrev = () =>
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const showNext = () =>
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 px-4 bg-[#F5EFE2]/60 border-y border-[#E3CFA3]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-[#7A5C22]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl text-[#2E261C]">
            {t.heading}
          </h2>
          <LotusDivider className="my-6" />
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {images.map((img, index) => (
            <motion.button
              key={img.id}
              type="button"
              onClick={() => openLightbox(index)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative overflow-hidden border border-[#B48C43]/55 bg-[#FCF9F2] p-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5C22] cursor-pointer"
              aria-label={`Open ${img.alt}`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F5EFE2]">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E261C]/92 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 p-2.5 text-[#FCF9F2] hover:text-[#B48C43] transition-colors cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-2 sm:left-6 p-3 text-[#FCF9F2] hover:text-[#B48C43] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <motion.img
              key={images[selectedIndex].id}
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] object-contain border border-[#B48C43]/55 shadow-2xl"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-2 sm:right-6 p-3 text-[#FCF9F2] hover:text-[#B48C43] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
