import React from 'react';
import { clinicData } from '../data/dataDental';

export interface LogoProps {
  className?: string;
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', compact = false }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`flex items-center justify-center rounded-xl bg-[#0B4EA2] shadow-sm shrink-0 transition-all ${
          compact ? 'w-9 h-9 p-1.5' : 'w-11 h-11 p-2'
        }`}
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          role="img"
          aria-label={`${clinicData.name} Dental Clinic logo`}
        >
          {/* Tooth */}
          <path
            d="M37 22C24 22 18 33 19 48C20 62 26 76 30 93C32 101 36 105 41 105C46 105 48 99 49 88C50 77 53 71 60 71C67 71 70 77 71 88C72 99 74 105 79 105C84 105 88 101 90 93C94 76 100 62 101 48C102 33 96 22 83 22C74 22 67 26 60 26C53 26 46 22 37 22Z"
            fill="#FFFFFF"
          />
          {/* Orange swoosh */}
          <path
            d="M25 84C9 76 6 61 23 52C42 42 78 39 95 27C103 21 101 14 91 12C109 12 117 22 112 33C105 48 74 56 44 65C24 71 19 78 25 84Z"
            fill="#F95700"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-tight text-[#0B4EA2] ${
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          }`}
          style={{ letterSpacing: '-0.025em' }}
        >
          {clinicData.name}
        </span>
        <span
          className={`font-bold tracking-[0.2em] text-slate-900 mt-0.5 ${
            compact ? 'text-[10px]' : 'text-[11px] sm:text-xs'
          }`}
        >
          DENTAL CLINIC
        </span>
      </div>
    </div>
  );
};

export default Logo;