export const SVG_VIEWBOX = "0 0 500 500";

export const ORGAN_PATHS = {
  leftKidney: "M 195,140 C 160,110 120,150 120,200 C 120,250 155,280 190,265 C 180,240 180,180 195,140 Z",
  rightKidney: "M 305,140 C 340,110 380,150 380,200 C 380,250 345,280 310,265 C 320,240 320,180 305,140 Z",
  
  // Outer highlights for glossy 3D edge effect
  leftKidneyHighlight: "M 125,180 C 122,210 135,245 160,260",
  rightKidneyHighlight: "M 375,180 C 378,210 365,245 340,260",

  // Shadows inside the inner bend
  leftKidneyShadow: "M 175,160 C 170,180 170,220 178,245",
  rightKidneyShadow: "M 325,160 C 330,180 330,220 322,245",

  // Main Aorta
  aorta: "M 240,80 L 240,360 L 248,360 L 248,80 Z",
  // Left Renal Artery branch (splits from aorta to left kidney)
  leftRenalArtery: "M 240,180 C 210,180 195,185 178,192 L 178,198 C 195,191 210,186 240,186 Z",
  // Right Renal Artery branch (splits from aorta to right kidney)
  rightRenalArtery: "M 248,185 C 280,185 295,190 322,192 L 322,198 C 295,196 280,191 248,191 Z",

  // Inferior Vena Cava
  venaCava: "M 252,80 L 252,360 L 260,360 L 260,80 Z",
  // Left Renal Vein (crosses over/under artery to left kidney)
  leftRenalVein: "M 252,195 C 215,195 195,200 178,202 L 178,208 C 195,206 215,201 252,201 Z",
  // Right Renal Vein (to right kidney)
  rightRenalVein: "M 260,192 C 290,192 305,200 322,202 L 322,208 C 305,206 290,198 260,198 Z",

  // Bladder shape
  bladder: "M 210,370 C 210,335 290,335 290,370 C 290,410 272,430 250,430 C 228,430 210,410 210,370 Z",
  bladderHighlight: "M 220,365 C 220,350 280,350 280,365",
  bladderShadow: "M 215,385 C 225,415 275,415 285,385",

  // Ureters - left and right paths (animated dashes flow through these)
  leftUreter: "M 180,225 C 180,280 215,315 224,372",
  rightUreter: "M 320,225 C 320,280 285,315 276,372",

  // Urethra
  urethra: "M 247,430 L 247,465 L 253,465 L 253,430 Z"
};

export const RIPPLE_INTERVAL = 2500; // ms
export const GLOW_DURATION = 3; // seconds
export const FLOAT_DURATION = 5; // seconds
export const FLOAT_Y_SWAY = 6; // px
export const PARALLAX_MAX_ROTATION = 5; // degrees
