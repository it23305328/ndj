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

        {/* Editorial timeline / divided rows */}
        <div className="mt-10 divide-y divide-[#B48C43]/45 border-y border-[#B48C43]/45">
          {weddingData.events.map((event, index) => {
            const Icon = iconMap[event.icon] || Sparkles;
            const localized = t.items[event.id] || {};
            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start"
              >
                <div className="md:col-span-5 flex items-start gap-4">
                  <div className="p-3 border border-[#B48C43]/60 bg-[#FCF9F2] text-[#7A5C22] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#2E261C]">
                      {localized.name || event.name}
                    </h3>
                    <p
                      className="mt-1 text-sm text-[#7A5C22]"
                      style={{ fontFamily: "var(--font-sinhala)" }}
                    >
                      {event.sinhalaName}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-3 text-sm sm:text-base text-[#7D6E58]">
                  <p className="leading-relaxed text-[#2E261C]/90">
                    {localized.description || event.description}
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-[#B48C43] shrink-0" />
                      <span>{localized.date || event.date}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#B48C43] shrink-0" />
                      <span>{event.time}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-sm">
                    <MapPin className="w-4 h-4 text-[#B48C43] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#2E261C]">{event.venue}</p>
                      <p>{event.address}</p>
                    </div>
                  </div>

                  {event.mapUrl ? (
                    <a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-xs uppercase tracking-[0.2em] text-[#7A5C22] hover:text-[#4D3915] underline underline-offset-4"
                    >
                      View on Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
