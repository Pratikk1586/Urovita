export type OrganType = 
  | 'kidney-left' 
  | 'kidney-right' 
  | 'arteries' 
  | 'veins' 
  | 'ureters' 
  | 'bladder' 
  | 'urethra' 
  | null;

export interface OrganProps {
  id?: string;
  hoveredOrgan: OrganType;
  setHoveredOrgan: (organ: OrganType) => void;
  onClick?: (organ: OrganType) => void;
  className?: string;
}

export interface Particle {
  id: number;
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  speedY: number;
  speedX: number;
}

export interface Ripple {
  id: number;
  key: string;
  cx: number;
  cy: number;
}

export interface MousePosition {
  x: number;
  y: number;
}

export interface MedicalIconData {
  id: string;
  label: string;
  icon: string; // lucide icon name
  x: number;
  y: number;
  delay: number;
}
