import React from "react";

/**
 * Symmetrical Lotus Mandala emblem inspired by traditional Sri Lankan stationery.
 */
export function LotusMandala({ className = "w-20 h-20" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#B48C43] ${className}`}
      aria-hidden="true"
    >
      {/* Outer dashed/dotted halo */}
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.65" />
      <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />

      {/* 8-fold symmetrical lotus petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 60 60)`}>
          <path
            d="M60 12C54 24 53 34 60 44C67 34 66 24 60 12Z"
            stroke="currentColor"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.06"
          />
          <circle cx="60" cy="8" r="1.3" fill="currentColor" opacity="0.75" />
        </g>
      ))}

      {/* Inner floral ring */}
      <circle cx="60" cy="60" r="16" stroke="currentColor" strokeWidth="1" />
      <circle cx="60" cy="60" r="6" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.12" />
    </svg>
  );
}

/**
 * Subtle Sri Lankan lotus divider in antique gold (#B48C43).
 */
export function LotusDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#B48C43]/75" />
      <svg
        width="40"
        height="24"
        viewBox="0 0 40 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#B48C43] shrink-0"
      >
        <path
          d="M20 2C17.5 7 16 11.5 16 15.5C16 18 17.8 20 20 20C22.2 20 24 18 24 15.5C24 11.5 22.5 7 20 2Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <path
          d="M16.2 16.5C13 15 10.5 11.5 9.5 7.5C12.5 8.5 15 11 16.2 14.5"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M23.8 16.5C27 15 29.5 11.5 30.5 7.5C27.5 8.5 25 11 23.8 14.5"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M13.5 18.5C9.5 18.5 6 16.5 4 13.5C7 13.5 10.5 14.8 13 17"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M26.5 18.5C30.5 18.5 34 16.5 36 13.5C33 13.5 29.5 14.8 27 17"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="20" cy="22" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#B48C43]/75" />
    </div>
  );
}

/**
 * Delicate corner botanical flourish for invitation frames.
 */
export function CornerFlourish({ className = "" }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#B48C43]/75 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path d="M2 2H24C14 2 6 10 6 20V2Z" stroke="currentColor" strokeWidth="0.9" fill="none" />
      <path d="M2 2V36" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2 2H36" stroke="currentColor" strokeWidth="1.1" />
      <path d="M10 10C15 10 19 6 19 2" stroke="currentColor" strokeWidth="0.85" />
      <circle cx="11" cy="11" r="1.4" fill="currentColor" />
    </svg>
  );
}
