import React from "react";
import { motion } from "framer-motion";
import { Flame, Heart, Sparkles, Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { LotusDivider } from "./Ornament";

const iconMap = {
  flame: Flame,
  heart: Heart,
  sparkles: Sparkles,
};

export default function WeddingEvents() {
  return (
    <section
      id="events"
      className="py-20 sm:py-28 px-4 bg-[#E9DDC8]/30 border-y border-[#C6A15B]/30"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-[#641D2D]">
            Celebration Schedule
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl text-[#292321]">
            Wedding Events
          </h2>
          <LotusDivider className="my-6" />
        </div>

        {/* Editorial divided rows rather than generic cards */}
        <div className="mt-10 divide-y divide-[#C6A15B]/45 border-y border-[#C6A15B]/45">
          {weddingData.events.map((event, index) => {
            const Icon = iconMap[event.icon] || Sparkles;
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
                  <div className="p-3 border border-[#C6A15B]/55 bg-[#FAF6ED] text-[#641D2D] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#292321]">
                      {event.name}
                    </h3>
                    <p
                      className="mt-1 text-sm text-[#641D2D]"
                      style={{ fontFamily: "var(--font-sinhala)" }}
                    >
                      {event.sinhalaName}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-3 text-sm sm:text-base text-[#5C524E]">
                  <p className="leading-relaxed text-[#292321]/90">{event.description}</p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-[#C6A15B] shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#C6A15B] shrink-0" />
                      <span>{event.time}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-sm">
                    <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#292321]">{event.venue}</p>
                      <p>{event.address}</p>
                    </div>
                  </div>

                  {event.mapUrl ? (
                    <a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-xs uppercase tracking-[0.2em] text-[#641D2D] hover:text-[#4A1320] underline underline-offset-4"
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
