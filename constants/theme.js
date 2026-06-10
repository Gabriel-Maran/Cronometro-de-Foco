export const COLORS = {
  bg: "#0F0F14",
  surface: "#1A1A24",
  surfaceAlt: "#22222F",
  accent: "#7C6AF7",
  accentLight: "#A89AF9",
  accentDim: "#3D3578",
  success: "#4ECBA4",
  text: "#F0EEF9",
  textMuted: "#8A87A8",
  textDim: "#4A4868",
  danger: "#F27070",
};

export const SIZES = {
  minMinutes: 1,
  maxMinutes: 60,
  stepMinutes: 1,
};

export const RING = {
  size: 260,
  strokeWidth: 14,
  get radius() {
    return (this.size - this.strokeWidth) / 2;
  },
  get circumference() {
    return 2 * Math.PI * this.radius;
  },
};
