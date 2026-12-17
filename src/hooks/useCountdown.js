import { useState, useEffect } from "react";

/**
 * Real-time countdown hook for a target ISO date string.
 * Handles null/invalid dates and reached/past dates cleanly.
 */
export function useCountdown(targetDateISO) {
  const calculateTimeLeft = () => {
    if (!targetDateISO) {
      return {
        isConfigured: false,
        isReached: false,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    const targetTime = new Date(targetDateISO).getTime();
    if (Number.isNaN(targetTime)) {
      return {
        isConfigured: false,
        isReached: false,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    const difference = targetTime - Date.now();
    if (difference <= 0) {
      return {
        isConfigured: true,
        isReached: true,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      isConfigured: true,
      isReached: false,
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    if (!targetDateISO) return undefined;

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDateISO]);

  return timeLeft;
}
