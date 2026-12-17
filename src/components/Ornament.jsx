import React from "react";

/**
 * Subtle Sri Lankan lotus divider in antique gold.
 */
export function LotusDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C6A15B]/70" />
      <svg
        width="36"
        height="24"
        viewBox="0 0 36 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C6A15B] shrink-0"
      >
        <path
          d="M18 2C15.5 7 14 11.5 14 15.5C14 18 15.8 20 18 20C20.2 20 22 18 22 15.5C22 11.5 20.5 7 18 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M14.2 16.5C11 15 8.5 11.5 7.5 7.5C10.5 8.5 13 11 14.2 14.5"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M21.8 16.5C25 15 27.5 11.5 28.5 7.5C25.5 8.5 23 11 21.8 14.5"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M12 18.5C8 18.5 4.5 16.5 2.5 13.5C5.5 13.5 9 14.8 11.5 17"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M24 18.5C28 18.5 31.5 16.5 33.5 13.5C30.5 13.5 27 14.8 24.5 17"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="18" cy="22" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C6A15B]/70" />
    </div>
  );
}

/**
 * Corner botanical flourish for invitation frames.
 */
export function CornerFlourish({ className = "" }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#C6A15B]/70 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path d="M2 2H24C14 2 6 10 6 20V2Z" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M2 2V36" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2 2H36" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 10C15 10 19 6 19 2" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="11" cy="11" r="1.5" fill="currentColor" />
    </svg>
  );
}
