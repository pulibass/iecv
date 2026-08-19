export const COLOR = {
  brand: "#662B41",
  brandDark: "#481D2E",
  brandLight: "#8A5267",
  brandSoft: "#F5EEF1",
  white: "#FFFFFF",
  bg: "#FAF9F8",
  ink: "#171518",
  muted: "#68636A",
  line: "#E8E2E5",
};

export const FONT = {
  sans: "'Plus Jakarta Sans', 'Manrope', system-ui, sans-serif",
};

// Curvas de easing consistentes para toda la web (Framer Motion)
export const EASE = {
  out: [0.16, 1, 0.3, 1] as const, // salida rápida, llegada suave — "premium"
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const DURATION = {
  fast: 0.35,
  base: 0.6,
  slow: 0.9,
};

// Interruptor único para el cursor personalizado (se autodesactiva en touch igual)
export const ENABLE_CUSTOM_CURSOR = true;
