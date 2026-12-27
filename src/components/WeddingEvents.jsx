import React from "react";
import { motion } from "framer-motion";
import { Flame, Heart, Sparkles, Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { LotusDivider } from "./Ornament";

const iconMap = {
  flame: Flame,
  heart: Heart,
  sparkles: Sparkles,
};

export default function WeddingEvents() {
  const { lang } = useLanguage();
  const t = translations[lang].events;

  return (
    <section
      id="events"
      className="py-20 sm:py-28 px-4 bg-[#F5EFE2]/60 border-y border-[#E3CFA3]"
    >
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

        {/* Arched-top luxury event cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {weddingData.events.map((event, index) => {
            const Icon = iconMap[event.icon] || Sparkles;
            const localized = t.items[event.id] || {};
            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="rounded-t-[160px] rounded-b-2xl border border-[#E3CFA3]/90 bg-[#FCF9F2]/95 px-7 pt-12 pb-8 sm:px-10 sm:pt-14 sm:pb-10 text-center shadow-[0_20px_50px_rgba(77,57,21,0.07)] flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C89D54] to-[#8C6D2E] text-[#FCF9F2] flex items-center justify-center shadow-[0_8px_20px_rgba(122,92,34,0.28)] mb-5">
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#7A5C22] font-semibold">
                  {localized.name || event.name}
                </h3>
                <p
                  className="mt-1 text-sm text-[#7A5C22]/85"
                  style={{ fontFamily: "var(--font-sinhala)" }}
                >
                  {event.sinhalaName}
                </p>

                <div className="mt-4 text-sm sm:text-base text-[#2E261C] font-medium">
                  <p>{event.venue}</p>
                  <p className="text-xs sm:text-sm text-[#7D6E58] font-normal mt-0.5">{event.address}</p>
                </div>

                <div className="my-5 h-[1px] w-12 bg-[#B48C43]/50" />

                <div className="space-y-1.5 text-sm text-[#7D6E58]">
                  <p className="flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4 text-[#B48C43]" />
                    <span>{localized.date || event.date}</span>
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4 text-[#B48C43]" />
                    <span>{event.time}</span>
                  </p>
                </div>

                <p className="mt-4 text-sm text-[#7D6E58] leading-relaxed">
                  {localized.description || event.description}
                </p>

                {event.mapUrl ? (
                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#7A5C22] hover:text-[#4D3915] transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{t.viewMap || "View Map"}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
