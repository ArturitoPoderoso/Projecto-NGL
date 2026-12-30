import React from 'react';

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
        <linearGradient id="nyHatGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <clipPath id="nyHatConeClip">
          <path d="M32 10 L13 52 Q32 58 51 52 Z" />
        </clipPath>
      </defs>

      {/* Pompón / estrella superior */}
      <g>
        <circle cx="32" cy="9" r="5" fill="url(#nyHatGold)" />
        <path
          d="M32 1 L33.5 6.5 L39 5 L35 9.5 L40 12.5 L34 12 L32 17 L30 12 L24 12.5 L29 9.5 L25 5 L30.5 6.5 Z"
          fill="#fef08a"
        />
      </g>

      {/* Cuerpo del cono con franjas negras y doradas */}
      <g clipPath="url(#nyHatConeClip)">
        <rect x="10" y="10" width="44" height="50" fill="#111827" />
        <path d="M8 25 L56 13 L56 20 L8 32 Z" fill="url(#nyHatGold)" />
        <path d="M8 38 L56 26 L56 33 L8 45 Z" fill="url(#nyHatGold)" />
        <path d="M8 51 L56 39 L56 46 L8 58 Z" fill="url(#nyHatGold)" />
      </g>

      {/* Contorno y borde inferior dorado */}
      <path
        d="M32 10 L13 52 Q32 58 51 52 Z"
        stroke="url(#nyHatGold)"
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

/**
 * Copas de champán brindando (SVG vectorial) para el lado derecho de la cabecera.
 */
export function ChampagneToast({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 84"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nyChampagneLiquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="nyGlassRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Chispas de brindis arriba */}
      <path d="M36 12 L33 4" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M41 11 L43 3" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M46 14 L52 9" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="38" cy="17" r="1.4" fill="#fef08a" />
      <circle cx="43" cy="19" r="1.1" fill="#ffffff" />

      {/* Copa izquierda (inclinada a la derecha) */}
      <g transform="rotate(14 30 48)">
        {/* Tallo y base */}
        <line x1="26" y1="50" x2="26" y2="74" stroke="url(#nyGlassRim)" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="26" cy="75" rx="8" ry="2.2" fill="url(#nyGlassRim)" />
        {/* Cáliz */}
        <path
          d="M17 20 L35 20 L33 42 C32.5 47 29.5 50 26 50 C22.5 50 19.5 47 19 42 Z"
          fill="#ffffff"
          fillOpacity="0.14"
          stroke="url(#nyGlassRim)"
          strokeWidth="1.6"
        />
        {/* Champán */}
        <path
          d="M18.6 31 L33.4 31 L32.6 41.5 C32.2 46 29.5 48.8 26 48.8 C22.5 48.8 19.8 46 19.4 41.5 Z"
          fill="url(#nyChampagneLiquid)"
        />
        {/* Burbujas */}
        <circle cx="24" cy="36" r="1" fill="#fef9c3" />
        <circle cx="28" cy="40" r="1.1" fill="#fef9c3" />
        <circle cx="26" cy="33" r="0.8" fill="#ffffff" />
        {/* Borde superior */}
        <ellipse cx="26" cy="20" rx="9" ry="2" fill="#ffffff" fillOpacity="0.2" stroke="#fef08a" strokeWidth="1.2" />
      </g>

      {/* Copa derecha (inclinada a la izquierda) */}
      <g transform="rotate(-14 52 48)">
        {/* Tallo y base */}
        <line x1="54" y1="50" x2="54" y2="74" stroke="url(#nyGlassRim)" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="54" cy="75" rx="8" ry="2.2" fill="url(#nyGlassRim)" />
        {/* Cáliz */}
        <path
          d="M45 20 L63 20 L61 42 C60.5 47 57.5 50 54 50 C50.5 50 47.5 47 47 42 Z"
          fill="#ffffff"
          fillOpacity="0.14"
          stroke="url(#nyGlassRim)"
          strokeWidth="1.6"
        />
        {/* Champán */}
        <path
          d="M46.6 31 L61.4 31 L60.6 41.5 C60.2 46 57.5 48.8 54 48.8 C50.5 48.8 47.8 46 47.4 41.5 Z"
          fill="url(#nyChampagneLiquid)"
        />
        {/* Burbujas */}
        <circle cx="52" cy="37" r="1" fill="#fef9c3" />
        <circle cx="56" cy="34" r="1.1" fill="#fef9c3" />
        <circle cx="54" cy="42" r="0.8" fill="#ffffff" />
        {/* Borde superior */}
        <ellipse cx="54" cy="20" rx="9" ry="2" fill="#ffffff" fillOpacity="0.2" stroke="#fef08a" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/**
 * Decoraciones de fondo de Año Nuevo para la cabecera azul noche del sticker:
 * fuegos artificiales dorados, estrellas y serpentinas.
 */
export function NewYearStickerDecorations() {
  return (
    <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Brillo radial cálido sutil */}
      <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-64 h-24 bg-amber-400/10 rounded-full blur-2xl" />

      {/* Fuego artificial esquina inferior izquierda */}
      <svg className="absolute -bottom-5 -left-5 w-24 h-24 opacity-65" viewBox="0 0 100 100" fill="none">
        <g stroke="#fbbf24" strokeWidth="1.3" strokeLinecap="round">
          <line x1="50" y1="50" x2="50" y2="12" />
          <line x1="50" y1="50" x2="76" y2="20" />
          <line x1="50" y1="50" x2="88" y2="48" />
          <line x1="50" y1="50" x2="78" y2="76" />
          <line x1="50" y1="50" x2="50" y2="88" />
          <line x1="50" y1="50" x2="22" y2="78" />
          <line x1="50" y1="50" x2="12" y2="50" />
          <line x1="50" y1="50" x2="22" y2="22" />
          <line x1="50" y1="50" x2="64" y2="15" stroke="#fef08a" strokeWidth="1" />
          <line x1="50" y1="50" x2="84" y2="33" stroke="#fef08a" strokeWidth="1" />
          <line x1="50" y1="50" x2="84" y2="63" stroke="#fef08a" strokeWidth="1" />
          <line x1="50" y1="50" x2="36" y2="15" stroke="#fef08a" strokeWidth="1" />
          <line x1="50" y1="50" x2="16" y2="34" stroke="#fef08a" strokeWidth="1" />
        </g>
        <circle cx="50" cy="50" r="3.5" fill="#fef08a" />
      </svg>

      {/* Fuego artificial esquina superior derecha */}
      <svg className="absolute -top-6 right-8 w-24 h-24 opacity-65" viewBox="0 0 100 100" fill="none">
        <g stroke="#fbbf24" strokeWidth="1.2" strokeLinecap="round">
          <line x1="50" y1="50" x2="50" y2="10" />
          <line x1="50" y1="50" x2="78" y2="22" />
          <line x1="50" y1="50" x2="90" y2="50" />
          <line x1="50" y1="50" x2="78" y2="78" />
          <line x1="50" y1="50" x2="50" y2="90" />
          <line x1="50" y1="50" x2="22" y2="78" />
          <line x1="50" y1="50" x2="10" y2="50" />
          <line x1="50" y1="50" x2="22" y2="22" />
          <line x1="50" y1="50" x2="65" y2="14" stroke="#fef08a" strokeWidth="1" />
          <line x1="50" y1="50" x2="86" y2="35" stroke="#fef08a" strokeWidth="1" />
          <line x1="50" y1="50" x2="35" y2="14" stroke="#fef08a" strokeWidth="1" />
          <line x1="50" y1="50" x2="14" y2="35" stroke="#fef08a" strokeWidth="1" />
        </g>
        <circle cx="50" cy="50" r="3" fill="#fef08a" />
      </svg>

      {/* Estrellas doradas */}
      <svg className="absolute bottom-2.5 left-28 w-3.5 h-3.5 text-amber-300 opacity-90" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
      </svg>
      <svg className="absolute top-2.5 left-24 w-3 h-3 text-amber-200 opacity-85" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
      </svg>
      <svg className="absolute bottom-2.5 right-24 w-3 h-3 text-amber-300 opacity-85" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
      </svg>

      {/* Serpentinas / confeti dorado */}
      <svg className="absolute top-2 left-20 w-5 h-5 text-amber-400 opacity-80" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 6 Q10 2 14 8 T22 10 L20 13 Q14 11 10 15 T2 9 Z" />
      </svg>
      <svg className="absolute bottom-2 left-20 w-5 h-5 text-amber-300 opacity-80 rotate-12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 12 Q9 7 14 13 T21 11 L20 14 Q14 17 9 12 T4 15 Z" />
      </svg>
      <svg className="absolute bottom-2 right-28 w-4 h-4 text-amber-400 opacity-80 -rotate-12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 8 Q10 4 14 10 T21 12 L19 15 Q13 13 9 16 T3 11 Z" />
      </svg>

      {/* Destellos sutiles */}
      <span className="absolute top-4 left-36 w-1 h-1 rounded-full bg-amber-200 opacity-75" />
      <span className="absolute bottom-4 left-44 w-1 h-1 rounded-full bg-amber-300 opacity-70" />
      <span className="absolute top-6 right-36 w-1.5 h-1.5 rounded-full bg-amber-200 opacity-60" />
      <span className="absolute bottom-5 right-36 w-1 h-1 rounded-full bg-white opacity-70" />
    </div>
  );
}
