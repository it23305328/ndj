import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Volume2, VolumeX, Globe, Home, Calendar, Heart, Image, MapPin, MailCheck } from "lucide-react";
import { weddingData } from "./data/weddingData";
import { translations } from "./data/translations";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import OpeningScreen from "./components/OpeningScreen";
import Hero from "./components/Hero";
import InvitationMessage from "./components/InvitationMessage";
import Countdown from "./components/Countdown";
import WeddingEvents from "./components/WeddingEvents";
import OurStory from "./components/OurStory";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";
import FallingPetals from "./components/FallingPetals";
import { LotusMandala } from "./components/Ornament";

function LanguageSwitch() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="fixed top-3.5 right-4 z-[60] inline-flex items-center rounded-full border border-[#E3CFA3] bg-[#FCF9F2]/95 backdrop-blur-sm p-1.5 shadow-sm"
    >
      <button
        type="button"
        onClick={() => setLang("si")}
        aria-pressed={lang === "si"}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
          lang === "si"
            ? "bg-[#B48C43] text-[#FCF9F2]"
            : "text-[#7A5C22] hover:bg-[#F5EFE2]"
        }`}
        style={{ fontFamily: "var(--font-sinhala)" }}
      >
        සිං
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider transition-colors cursor-pointer ${
          lang === "en"
            ? "bg-[#B48C43] text-[#FCF9F2]"
            : "text-[#7A5C22] hover:bg-[#F5EFE2]"
        }`}
      >
        EN
      </button>
    </div>
  );
}

function WeddingContent() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const audioRef = useRef(null);
  const { lang } = useLanguage();
  const t = translations[lang];

  useEffect(() => {
    if (!isOpened) return;
    const sectionIds = ["hero", "events", "story", "gallery", "location", "rsvp"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isOpened]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
    if (audioRef.current && weddingData.musicUrl) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF9F2] text-[#2E261C]">
      {/* Gentle falling flower petals */}
      <FallingPetals />

      {/* Subtle slowly rotating mandala background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="opacity-[0.045]"
        >
          <LotusMandala className="w-[520px] h-[520px] sm:w-[760px] sm:h-[760px]" />
        </motion.div>
      </div>

      {/* Top-right corner language switch */}
      <LanguageSwitch />

      <AnimatePresence>
        {!isOpened && <OpeningScreen onOpen={handleOpenInvitation} />}
      </AnimatePresence>

      {weddingData.musicUrl ? (
        <>
          <audio ref={audioRef} src={weddingData.musicUrl} loop preload="auto" />
          {isOpened && (
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={isPlaying ? "Mute background music" : "Unmute background music"}
              title={isPlaying ? "Mute music" : "Play music"}
              className="fixed bottom-16 right-4 sm:bottom-8 sm:right-4 z-40 p-2.5 rounded-full border border-[#B48C43] bg-[#FCF9F2]/95 text-[#7A5C22] shadow-md hover:bg-[#F5EFE2] transition-colors cursor-pointer"
            >
              {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          )}
        </>
      ) : null}

      {isOpened && (
        <>
          <header className="hidden sm:block sticky top-0 z-30 bg-[#FCF9F2]/80 backdrop-blur-md border-b border-[#E3CFA3]/40">
            <nav
              aria-label="Wedding sections"
              className="max-w-6xl mx-auto px-4 py-4 pr-36 flex items-center justify-end gap-6"
            >
              <div className="flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#7D6E58]">
                <a href="#events" className="hover:text-[#7A5C22] transition-colors">
                  {t.nav.events}
                </a>
                <a href="#story" className="hover:text-[#7A5C22] transition-colors">
                  {t.nav.story}
                </a>
                <a href="#gallery" className="hover:text-[#7A5C22] transition-colors">
                  {t.nav.gallery}
                </a>
                <a href="#location" className="hover:text-[#7A5C22] transition-colors">
                  {t.nav.location}
                </a>
                <a
                  href="#rsvp"
                  className="border border-[#7A5C22] px-3.5 py-1.5 text-[#7A5C22] hover:bg-[#7A5C22] hover:text-[#FCF9F2] transition-colors"
                >
                  {t.nav.rsvp}
                </a>
              </div>
            </nav>
          </header>

          {/* Mobile bottom-centered icon navigation */}
          <nav
            aria-label="Mobile navigation"
            className="sm:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 px-3 py-2 rounded-full border border-[#B48C43]/75 bg-[#FCF9F2]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(48,41,35,0.14)]"
          >
            <a
              href="#hero"
              aria-label="Home"
              title="Home"
              className={`p-2.5 rounded-full transition-all duration-300 ${
                activeSection === "hero"
                  ? "bg-gradient-to-br from-[#C89D54] to-[#8C6D2E] text-[#FCF9F2] shadow-md scale-105"
                  : "text-[#7A5C22] hover:bg-[#F5EFE2]"
              }`}
            >
              <Home className="w-4 h-4" />
            </a>
            <a
              href="#events"
              aria-label={t.nav.events}
              title={t.nav.events}
              className={`p-2.5 rounded-full transition-all duration-300 ${
                activeSection === "events"
                  ? "bg-gradient-to-br from-[#C89D54] to-[#8C6D2E] text-[#FCF9F2] shadow-md scale-105"
                  : "text-[#7A5C22] hover:bg-[#F5EFE2]"
              }`}
            >
              <Calendar className="w-4 h-4" />
            </a>
            <a
              href="#story"
              aria-label={t.nav.story}
              title={t.nav.story}
              className={`p-2.5 rounded-full transition-all duration-300 ${
                activeSection === "story"
                  ? "bg-gradient-to-br from-[#C89D54] to-[#8C6D2E] text-[#FCF9F2] shadow-md scale-105"
                  : "text-[#7A5C22] hover:bg-[#F5EFE2]"
              }`}
            >
              <Heart className="w-4 h-4" />
            </a>
            <a
              href="#gallery"
              aria-label={t.nav.gallery}
              title={t.nav.gallery}
              className={`p-2.5 rounded-full transition-all duration-300 ${
                activeSection === "gallery"
                  ? "bg-gradient-to-br from-[#C89D54] to-[#8C6D2E] text-[#FCF9F2] shadow-md scale-105"
                  : "text-[#7A5C22] hover:bg-[#F5EFE2]"
              }`}
            >
              <Image className="w-4 h-4" />
            </a>
            <a
              href="#location"
              aria-label={t.nav.location}
              title={t.nav.location}
              className={`p-2.5 rounded-full transition-all duration-300 ${
                activeSection === "location"
                  ? "bg-gradient-to-br from-[#C89D54] to-[#8C6D2E] text-[#FCF9F2] shadow-md scale-105"
                  : "text-[#7A5C22] hover:bg-[#F5EFE2]"
              }`}
            >
              <MapPin className="w-4 h-4" />
            </a>
            <a
              href="#rsvp"
              aria-label={t.nav.rsvp}
              title={t.nav.rsvp}
              className={`p-2.5 rounded-full transition-all duration-300 ${
                activeSection === "rsvp"
                  ? "bg-gradient-to-br from-[#C89D54] to-[#8C6D2E] text-[#FCF9F2] shadow-md scale-105"
                  : "text-[#7A5C22] hover:bg-[#F5EFE2]"
              }`}
            >
              <MailCheck className="w-4 h-4" />
            </a>
          </nav>

          <main className="relative z-10">
            <Hero />
            <InvitationMessage />
            <Countdown />
            <WeddingEvents />
            <OurStory />
            <Gallery />
            <Location />
            <RSVP />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <WeddingContent />
      </LanguageProvider>
    </MotionConfig>
  );
}
