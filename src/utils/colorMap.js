const COLOR_HEX = {
  White: "#FFFFFF",
  Black: "#000000",
  Gray: "#9CA3AF",
  Beige: "#D4B896",
  Green: "#22C55E",
  Pink: "#EC4899",
  Blue: "#3B82F6",
  Navy: "#1E3A5F",
  Khaki: "#C3B091",
  Olive: "#6B8E23",
  Cream: "#FFFDD0",
  Brown: "#8B4513",
  Red: "#EF4444",
  Yellow: "#EAB308",
};

const LIGHT_COLORS = new Set(["White", "Cream", "Beige", "Yellow"]);

export const getColorHex = (name) => COLOR_HEX[name] ?? "#9CA3AF";

export const isLightColor = (name) => LIGHT_COLORS.has(name);
