import React, { useState, useRef } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { weddingData } from "./data/weddingData";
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

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF6ED] text-[#292321]">
        <AnimatePresence>
          {!isOpened && <OpeningScreen onOpen={() => setIsOpened(true)} />}
        </AnimatePresence>

        {weddingData.musicUrl ? (
          <>
            <audio ref={audioRef} src={weddingData.musicUrl} loop preload="none" />
            {isOpened && (
              <button
                type="button"
                onClick={toggleMusic}
                aria-label={isPlaying ? "Pause background music" : "Play background music"}
                className="fixed bottom-5 right-5 z-40 p-3 rounded-full border border-[#C6A15B] bg-[#FAF6ED]/95 text-[#641D2D] shadow-md hover:bg-[#E9DDC8] transition-colors cursor-pointer"
              >
                {isPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
            )}
          </>
        ) : null}

        {isOpened && (
          <>
            <header className="sticky top-0 z-30 border-b border-[#C6A15B]/30 bg-[#FAF6ED]/90 backdrop-blur-sm">
              <nav
                aria-label="Wedding sections"
                className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4"
              >
                <a
                  href="#hero"
                  className="text-base sm:text-lg font-semibold text-[#641D2D]"
                  style={{ fontFamily: "var(--font-sinhala)" }}
                >
                  {weddingData.couple.groomSinhala} &amp; {weddingData.couple.brideSinhala}
                </a>
                <div className="hidden sm:flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#5C524E]">
                  <a href="#events" className="hover:text-[#641D2D] transition-colors">
                    Events
                  </a>
                  <a href="#story" className="hover:text-[#641D2D] transition-colors">
                    Story
                  </a>
                  <a href="#gallery" className="hover:text-[#641D2D] transition-colors">
                    Gallery
                  </a>
                  <a href="#location" className="hover:text-[#641D2D] transition-colors">
                    Location
                  </a>
                  <a
                    href="#rsvp"
                    className="border border-[#641D2D] px-3.5 py-1.5 text-[#641D2D] hover:bg-[#641D2D] hover:text-[#FAF6ED] transition-colors"
                  >
                    RSVP
                  </a>
                </div>
                <a
                  href="#rsvp"
                  className="sm:hidden border border-[#641D2D] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#641D2D]"
                >
                  RSVP
                </a>
              </nav>
            </header>

            <main>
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
    </MotionConfig>
  );
}
