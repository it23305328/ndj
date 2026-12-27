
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
    <section
      id="location"
      className="w-full py-20 sm:py-28 px-4 bg-[#FCF9F2] paper-texture"
    >
      <div className="w-full max-w-5xl mx-auto">

        {/* Section Heading */}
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
          className="mt-10 space-y-6 w-full max-w-4xl mx-auto"
        >

          {/* Venue Details Card */}
          <div className="w-full rounded-2xl border border-[#E3CFA3]/90 bg-[#FCF9F2]/95 p-7 sm:p-10 text-center shadow-[0_18px_48px_rgba(77,57,21,0.07)] flex flex-col items-center">

            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C89D54] to-[#8C6D2E] text-[#FCF9F2] flex items-center justify-center shadow-md mb-4">
              <MapPin className="w-6 h-6" />
            </div>

            <p className="text-[11px] uppercase tracking-[0.26em] text-[#7A5C22]">
              {t.sublabel}
            </p>

            <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#2E261C] font-semibold">
              {location.venueName}
            </h3>

            <p className="mt-2 text-sm sm:text-base text-[#7D6E58] leading-relaxed max-w-md">
              {location.address}
            </p>

            {location.parkingNote ? (
              <p className="mt-2 text-xs sm:text-sm italic text-[#7D6E58]/90">
                {location.parkingNote}
              </p>
            ) : null}

            {/* Directions Button */}
            <div className="mt-6">
              {location.googleMapsDirectionsUrl ? (
                <a
                  href={location.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B48C43] to-[#8C6D2E] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#FCF9F2] shadow-md hover:opacity-95 transition-opacity"
                >
                  <Navigation className="w-4 h-4" />
                  {t.directions}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-2 rounded-full border border-[#B48C43]/50 bg-[#F5EFE2]/60 px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#7D6E58] cursor-not-allowed"
                >
                  <Navigation className="w-4 h-4" />
                  {t.directionsPending}
                </button>
              )}
            </div>
          </div>

          {/* Responsive Google Maps Container */}
          <div
            className="
              relative
              w-full
              h-[450px]
              sm:h-[550px]
              md:h-[650px]
              lg:h-[700px]
              rounded-2xl
              border border-[#E3CFA3]/90
              bg-[#F5EFE2]/50
              overflow-hidden
              shadow-[0_18px_48px_rgba(77,57,21,0.07)]
            "
          >
            {location.googleMapsEmbedUrl ? (
              <iframe
                title="Dutch Gate Wedding Venue Map"
                src={location.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                className="absolute inset-0 block w-full h-full border-0"
                style={{
                  width: "100%",
                  height: "100%",
                  minWidth: "100%",
                  minHeight: "100%",
                  display: "block",
                  border: 0,
                }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="w-8 h-8 text-[#B48C43] mx-auto mb-3" />

                <p className="font-serif text-xl text-[#2E261C]">
                  Interactive Map Placeholder
                </p>

                <p className="mt-2 text-xs sm:text-sm text-[#7D6E58]">
                  Add{" "}
                  <code className="text-[#7A5C22]">
                    googleMapsEmbedUrl
                  </code>{" "}
                  in{" "}
                  <code className="text-[#7A5C22]">
                    src/data/weddingData.js
                  </code>{" "}
                  once the venue is finalized.
                </p>
              </div>
            )}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
