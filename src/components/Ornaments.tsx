import type { SVGProps } from 'react';

export function CornerFiligree({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 102V32C8 18.745 18.745 8 32 8H102"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M18 82V34C18 25.163 25.163 18 34 18H82"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeDasharray="2.5 3.5"
        strokeOpacity="0.7"
      />
      <path
        d="M12 12C24 14 29 22 28 34C18 27 14 22 12 12Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M32 24C39 18 48 18 52 24C44 27 38 27 32 24Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path
        d="M24 32C18 39 18 48 24 52C27 44 27 38 24 32Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <circle cx="38" cy="18" r="1.8" fill="currentColor" />
      <circle cx="18" cy="38" r="1.8" fill="currentColor" />
    </svg>
  );
}

export function CrossBotanicalCrest({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="48"
        cy="48"
        r="43"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.4"
      />
      <circle
        cx="48"
        cy="48"
        r="37"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 3.5"
        strokeOpacity="0.55"
      />
      {/* Delicate rays behind cross intersection */}
      <path
        d="M48 23L48 16M37 28L33 24M59 28L63 24M37 46L33 50M59 46L63 50"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      {/* Main Christian Cross */}
      <path
        d="M48 20V74M32 37H64"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M48 20L45.5 24.5H50.5L48 20Z"
        fill="currentColor"
      />
      {/* Olive branches curving around the base */}
      <path
        d="M26 62C31 69 39 73 48 74C57 73 65 69 70 62"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M32 67C28 63 28 58 32 56C35 60 35 64 32 67Z"
        fill="currentColor"
        fillOpacity="0.25"
      />
      <path
        d="M64 67C68 63 68 58 64 56C61 60 61 64 64 67Z"
        fill="currentColor"
        fillOpacity="0.25"
      />
    </svg>
  );
}

export function BotanicalCrossSpray({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Flowing symmetrical stems */}
      <path
        d="M180 38C136 38 102 16 24 28"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M180 38C224 38 258 16 336 28"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M180 38C144 43 116 49 74 44"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path
        d="M180 38C216 43 244 49 286 44"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />

      {/* Central Christian Cross */}
      <path
        d="M180 10V62M166 26H194"
        stroke="#8A6522"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="180" cy="26" r="2.2" fill="#FFFDF9" stroke="#8A6522" strokeWidth="1" />

      {/* Left olive & lily leaves */}
      <path
        d="M114 25C122 14 134 17 130 27C124 29 118 28 114 25Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M72 24C79 14 91 17 87 26C82 28 76 27 72 24Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M100 44C106 37 116 39 114 46C109 48 103 47 100 44Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <circle cx="152" cy="34" r="2" fill="currentColor" />
      <circle cx="44" cy="27" r="1.6" fill="currentColor" fillOpacity="0.7" />

      {/* Right olive & lily leaves */}
      <path
        d="M246 25C238 14 226 17 230 27C236 29 242 28 246 25Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M288 24C281 14 269 17 273 26C278 28 284 27 288 24Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M260 44C254 37 244 39 246 46C251 48 257 47 260 44Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <circle cx="208" cy="34" r="2" fill="currentColor" />
      <circle cx="316" cy="27" r="1.6" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

export function InterlockingRingsEmblem({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 66"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Cross above rings */}
      <path
        d="M50 5V21M43.5 11.5H56.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Left band */}
      <circle cx="38" cy="40" r="19" stroke="currentColor" strokeWidth="2" />
      <circle
        cx="38"
        cy="40"
        r="15"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.45"
      />
      {/* Right band */}
      <circle cx="62" cy="40" r="19" stroke="currentColor" strokeWidth="2" />
      <circle
        cx="62"
        cy="40"
        r="15"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.45"
      />
      {/* Small diamond sparkle at crown */}
      <path
        d="M38 20L35.5 17L38 14L40.5 17L38 20Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
    </svg>
  );
}

export function EditorialDivider({
  variant = 'cross',
  className = '',
}: {
  variant?: 'cross' | 'diamond';
  className?: string;
}) {
  return (
    <div
      className={`mx-auto flex max-w-[280px] items-center justify-center gap-4 text-[#C29B4D] ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C29B4D]/70 to-[#C29B4D]/35" />
      {variant === 'cross' ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3V21M6.5 9H17.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3L15.2 8.8L21 12L15.2 15.2L12 21L8.8 15.2L3 12L8.8 8.8L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.2"
          />
        </svg>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C29B4D]/70 to-[#C29B4D]/35" />
    </div>
  );
}

export function CrossDetailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3V21M7 8.5H17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="8.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function SanctuaryDetailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2.5V6.5M10 4.5H14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M5.5 21V11.2L12 6.5L18.5 11.2V21H5.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.75 21V15.75C9.75 14.507 10.757 13.5 12 13.5C13.243 13.5 14.25 14.507 14.25 15.75V21"
        stroke="currentColor"
        strokeWidth="1.45"
      />
    </svg>
  );
}
