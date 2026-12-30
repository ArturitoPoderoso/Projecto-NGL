import React from 'react';

const SPARKLES = [
  { left: '8%', size: 3.5, duration: 10, delay: 0, color: '#fde047' },
  { left: '18%', size: 2.5, duration: 12, delay: 1.5, color: '#ffffff' },
  { left: '29%', size: 4, duration: 11, delay: 0.6, color: '#f59e0b' },
  { left: '41%', size: 3, duration: 13, delay: 2.8, color: '#fef08a' },
  { left: '54%', size: 3.5, duration: 10.5, delay: 1.1, color: '#fde047' },
  { left: '66%', size: 2.5, duration: 12.5, delay: 2.2, color: '#ffffff' },
  { left: '77%', size: 4, duration: 11.2, delay: 0.4, color: '#f59e0b' },
  { left: '88%', size: 3, duration: 13.5, delay: 3.4, color: '#fef08a' },
  { left: '24%', size: 2.5, duration: 14, delay: 4.1, color: '#fde047' },
  { left: '61%', size: 3, duration: 12.8, delay: 4.8, color: '#ffffff' },
  { left: '92%', size: 3.5, duration: 11.8, delay: 3.9, color: '#fde047' },
];

/**
 * Destellos dorados y blancos sutiles cayendo en el fondo.
 */
export function GoldenSparklesEffect() {
  return (
    <div
      className="pointer-events-none select-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {SPARKLES.map((s, idx) => (
        <span
          key={idx}
          className="animate-sparkle-fall absolute -top-4 rounded-full"
          style={{
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            boxShadow: `0 0 6px ${s.color}`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Fuegos artificiales estilizados con chispitas en las puntas, ubicados en zonas libres.
 */
function FireworkBurst({ className = '', delay = '0s' }) {
  return (
    <svg
      className={`animate-firework-burst ${className}`}
      style={{ animationDelay: delay }}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="#fbbf24" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 3">
        <line x1="50" y1="50" x2="50" y2="14" />
        <line x1="50" y1="50" x2="75" y2="25" />
        <line x1="50" y1="50" x2="86" y2="50" />
        <line x1="50" y1="50" x2="75" y2="75" />
        <line x1="50" y1="50" x2="50" y2="86" />
        <line x1="50" y1="50" x2="25" y2="75" />
        <line x1="50" y1="50" x2="14" y2="50" />
        <line x1="50" y1="50" x2="25" y2="25" />
      </g>
      <g fill="#fef08a">
        <circle cx="50" cy="12" r="2.2" />
        <circle cx="77" cy="23" r="2" />
        <circle cx="88" cy="50" r="2.2" />
        <circle cx="77" cy="77" r="2" />
        <circle cx="50" cy="88" r="2.2" />
        <circle cx="23" cy="77" r="2" />
        <circle cx="12" cy="50" r="2.2" />
        <circle cx="23" cy="23" r="2" />
      </g>
      <circle cx="50" cy="50" r="3" fill="#fde047" />
    </svg>
  );
}

/**
 * Luces de fuegos artificiales en espacios libres (sin tapar escudo ni lemas).
 */
export function NewYearFireworkLights() {
  return (
    <div className="pointer-events-none select-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <FireworkBurst className="absolute top-[16%] left-2 sm:left-10 w-20 h-20 sm:w-28 sm:h-28" delay="0s" />
      <FireworkBurst className="absolute top-[18%] right-2 sm:right-12 w-16 h-16 sm:w-24 sm:h-24" delay="1.6s" />
    </div>
  );
}

/**
 * Banner compacto "¡Feliz Año Nuevo 2027!" para colocar encima de la tarjeta.
 */
export function NewYearBannerPill() {
  return (
    <div className="flex justify-center mb-2.5 sm:mb-3">
      <div className="inline-flex items-center gap-1.5 bg-[#1a1412]/90 border border-[#f5b82e]/65 rounded-full px-3.5 py-1 shadow-lg shadow-amber-950/30 backdrop-blur-sm">
        <span className="text-xs sm:text-sm">✨</span>
        <span className="text-[11px] sm:text-xs font-extrabold tracking-wide bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200 bg-clip-text text-transparent">
          ¡Feliz Año Nuevo 2027!
        </span>
        <span className="text-xs sm:text-sm">🥂</span>
      </div>
    </div>
  );
}

/**
 * Luces cálidas y destellos sutiles en la cabecera naranja de la tarjeta.
 */
export function CardHeaderLights() {
  return (
    <>
      {/* Lucecitas cálidas en la esquina superior derecha de la tarjeta */}
      <div className="pointer-events-none select-none absolute top-1.5 right-3 flex items-center gap-2 z-10" aria-hidden="true">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-100 animate-twinkle-soft shadow-[0_0_6px_#fef08a]" />
        <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 animate-twinkle-soft shadow-[0_0_6px_#fde047]" style={{ animationDelay: '0.6s' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-twinkle-soft shadow-[0_0_6px_#ffffff]" style={{ animationDelay: '1.2s' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-amber-200 animate-twinkle-soft shadow-[0_0_6px_#fde68a]" style={{ animationDelay: '1.8s' }} />
      </div>

      {/* Destellos limpios a la derecha */}
      <div className="pointer-events-none select-none flex items-center gap-1.5 flex-shrink-0" aria-hidden="true">
        <svg className="w-3.5 h-3.5 text-amber-100 animate-twinkle-soft drop-shadow-sm" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
        <svg
          className="w-4 h-4 text-white animate-twinkle-soft drop-shadow-sm"
          style={{ animationDelay: '1.1s' }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
      </div>
    </>
  );
}

/**
 * Gorrito de fiesta negro y dorado (SVG vectorial) para colocar sobre el avatar de la Urraca.
 */
export function PartyHatOverlay({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="publicHatGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <clipPath id="publicHatConeClip">
          <path d="M32 10 L13 52 Q32 58 51 52 Z" />
        </clipPath>
      </defs>

      <g>
        <circle cx="32" cy="9" r="5" fill="url(#publicHatGold)" />
        <path
          d="M32 1 L33.5 6.5 L39 5 L35 9.5 L40 12.5 L34 12 L32 17 L30 12 L24 12.5 L29 9.5 L25 5 L30.5 6.5 Z"
          fill="#fef08a"
        />
      </g>

      <g clipPath="url(#publicHatConeClip)">
        <rect x="10" y="10" width="44" height="50" fill="#111827" />
        <path d="M8 25 L56 13 L56 20 L8 32 Z" fill="url(#publicHatGold)" />
        <path d="M8 38 L56 26 L56 33 L8 45 Z" fill="url(#publicHatGold)" />
        <path d="M8 51 L56 39 L56 46 L8 58 Z" fill="url(#publicHatGold)" />
      </g>

      <path
        d="M32 10 L13 52 Q32 58 51 52 Z"
        stroke="url(#publicHatGold)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M12 52 Q32 58 52 52"
        stroke="#fef08a"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
