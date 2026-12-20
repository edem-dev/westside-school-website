export type AccentTone = "pink" | "yellow" | "lilac" | "pale";

export const accentToneClasses: Record<AccentTone, string> = {
  pink: "bg-pink",
  yellow: "bg-yellow",
  lilac: "bg-lilac",
  pale: "bg-pale",
};

export type CardTone = AccentTone | "white" | "tint" | "neon";

export const cardToneClasses: Record<CardTone, string> = {
  white: "bg-white",
  pink: "bg-pink",
  yellow: "bg-yellow",
  lilac: "bg-lilac",
  pale: "bg-pale",
  tint: "bg-tint",
  neon: "bg-neon",
};

export type TagTone = AccentTone | "white" | "navy";

export const tagToneClasses: Record<TagTone, string> = {
  white: "bg-white text-navy",
  pink: "bg-pink text-navy",
  yellow: "bg-yellow text-navy",
  lilac: "bg-lilac text-navy",
  pale: "bg-pale text-navy",
  navy: "bg-navy text-white",
};
