import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { LotusDivider } from "./Ornament";

export default function Location() {
  const { location } = weddingData;
  const { lang } = useLanguage();
  const t = translations[lang].location;

  return (
    <section id="location" className="py-20 sm:py-28 px-4 bg-[#FCF9F2] paper-texture">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-[#B48C43]/60 bg-[#FCF9F2] p-6 sm:p-10"
        >
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#7A5C22]">
              <MapPin className="w-4 h-4 text-[#B48C43]" />
              <span>{t.sublabel}</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl text-[#2E261C]">
              {location.venueName}
            </h3>

            <p className="text-sm sm:text-base text-[#7D6E58] leading-relaxed">
              {location.address}
            </p>

            {location.parkingNote ? (
              <p className="text-xs sm:text-sm italic text-[#7D6E58]/90">
                {location.parkingNote}
              </p>
            ) : null}

            <div className="pt-3">
              {location.googleMapsDirectionsUrl ? (
                <a
                  href={location.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#7A5C22] bg-[#7A5C22] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#FCF9F2] hover:bg-[#4D3915] transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  {t.directions}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-2 border border-[#B48C43]/50 bg-[#F5EFE2]/60 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#7D6E58] cursor-not-allowed"
                >
                  <Navigation className="w-4 h-4" />
                  {t.directionsPending}
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[280px] sm:min-h-[340px] border border-[#E3CFA3] bg-[#F5EFE2]/50 flex items-center justify-center overflow-hidden">
            {location.googleMapsEmbedUrl ? (
              <iframe
                title="Wedding Venue Map"
                src={location.googleMapsEmbedUrl}
                className="w-full h-full min-h-[320px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="p-8 text-center max-w-sm">
                <MapPin className="w-8 h-8 text-[#B48C43] mx-auto mb-3" />
                <p className="font-serif text-xl text-[#2E261C]">
                  Interactive Map Placeholder
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#7D6E58]">
                  Add <code className="text-[#7A5C22]">googleMapsEmbedUrl</code> in{" "}
                  <code className="text-[#7A5C22]">src/data/weddingData.js</code> once the
                  venue is finalized.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
