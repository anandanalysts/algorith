import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  showIcon?: boolean;
  showSlogan?: boolean;
  sloganClassName?: string;
  wordmarkClassName?: string;
  techBadgeClassName?: string;
  technologiesBadgeClassName?: string;
  dark?: boolean;
}

/**
 * Geometric Algorith Symbol — Clean, technical, burnt-orange accent
 */
export function AlgorithLogoIcon({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ALGorith Technologies Symbol"
    >
      <defs>
        <linearGradient id="algoOrangeGrad" x1="10" y1="90" x2="90" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#171717" />
          <stop offset="60%" stopColor="#D26938" />
          <stop offset="100%" stopColor="#E28052" />
        </linearGradient>
      </defs>

      {/* Structured Minimal Hexagon */}
      <path
        d="M 50 8 L 86 28 L 86 72 L 50 92 L 14 72 L 14 28 Z"
        stroke="#171717"
        strokeWidth="6"
        strokeLinejoin="round"
        fill="#FAF9F6"
      />

      {/* Internal Geometry & Core Focal Node */}
      <path
        d="M 50 24 L 72 37 L 72 63 L 50 76 L 28 63 L 28 37 Z"
        stroke="#D26938"
        strokeWidth="4"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="50" cy="50" r="9" fill="#171717" />
      <circle cx="50" cy="50" r="4.5" fill="#D26938" />
    </svg>
  );
}

/**
 * Clean Single Wordmark for Navigation (Zone 1 of Top Bar Contract)
 */
export function AlgorithWordmark({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span className={`font-display font-bold tracking-tight inline-flex items-baseline whitespace-nowrap ${dark ? 'text-white' : 'text-[#171717]'} ${className}`}>
      <span>AL</span>
      <span className="text-[#D26938]">G</span>
      <span>orith</span>
      <span className="ml-1 text-[11px] font-mono font-semibold tracking-wider text-[#6B6B6B] uppercase">Technologies</span>
    </span>
  );
}

/**
 * Brand Lockup matching official brand specification
 */
export function AlgorithBrandLockup({
  showIcon = false,
  showSlogan = true,
  className = "",
  wordmarkClassName = "text-2xl sm:text-3xl",
  sloganClassName = "text-[9px] sm:text-[10px]",
  techBadgeClassName = "text-[9px] sm:text-[10px] px-2 py-0.5",
  technologiesBadgeClassName,
  dark = false
}: LogoProps) {
  const badgeClasses = technologiesBadgeClassName || techBadgeClassName;

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      {/* Top Line: Icon + Wordmark + TECHNOLOGIES Badge */}
      <div className="flex items-center gap-2.5">
        {showIcon && (
          <div className="w-8 h-8 rounded-md bg-[#F0EFEB] border border-[#DFDFDA] flex items-center justify-center p-1 shrink-0">
            <AlgorithLogoIcon size={24} />
          </div>
        )}

        <div className="flex items-center gap-2">
          {/* Main Wordmark */}
          <div className={`font-display font-bold tracking-tight flex items-baseline leading-none ${dark ? 'text-white' : 'text-[#171717]'} ${wordmarkClassName}`}>
            <span>AL</span>
            <span className="text-[#D26938]">G</span>
            <span>orith</span>
          </div>

          {/* TECHNOLOGIES Badge */}
          <div className={`font-mono font-bold uppercase text-[#D26938] bg-[#F0EFEB] border border-[#DFDFDA] rounded px-1.5 py-0.5 tracking-wider flex items-center justify-center text-xs ${badgeClasses}`}>
            Technologies
          </div>
        </div>
      </div>

      {/* Bottom Line: Slogan */}
      {showSlogan && (
        <div className={`font-mono uppercase tracking-[0.2em] font-medium mt-1 leading-none ${dark ? 'text-neutral-400' : 'text-[#6B6B6B]'} ${sloganClassName}`}>
          THINK &bull; BUILD &bull; AUTOMATE &bull; GROW
        </div>
      )}
    </div>
  );
}

/**
 * Default Logo Component (Used in Navigation & Footer)
 */
export function AlgorithLogo({
  className = "",
  size = 32,
  showIcon = true,
  showSlogan = true,
  dark = false
}: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {showIcon && (
        <div className="relative group/icon flex items-center justify-center shrink-0">
          <div className="w-9 h-9 rounded-md bg-[#F0EFEB] border border-[#DFDFDA] flex items-center justify-center p-1">
            <AlgorithLogoIcon size={size} />
          </div>
        </div>
      )}

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className={`font-display text-xl sm:text-2xl font-bold tracking-tight flex items-baseline leading-none ${dark ? 'text-white' : 'text-[#171717]'}`}>
            <span>AL</span>
            <span className="text-[#D26938]">G</span>
            <span>orith</span>
          </span>

          <span className="font-mono text-[9px] font-bold text-[#D26938] uppercase px-1.5 py-0.5 rounded bg-[#F0EFEB] border border-[#DFDFDA] tracking-wider">
            Technologies
          </span>
        </div>

        {showSlogan && (
          <div className={`font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.18em] font-medium mt-1 leading-none ${dark ? 'text-neutral-400' : 'text-[#6B6B6B]'}`}>
            THINK &bull; BUILD &bull; AUTOMATE &bull; GROW
          </div>
        )}
      </div>
    </div>
  );
}

export { AlgorithLogo as Logo };

