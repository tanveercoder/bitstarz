export interface SocialLink {
  id: string;
  href: string;
  ariaLabel: string;
  iconClass: string; // e.g., 'is-telegram', 'is-facebook'
}

export interface ProviderImage {
  id: string;
  src: string;
  alt: string;
  minWidth: number; // For the inline style min-width
  href?: string; // Optional link for images like AskGamblers, Casino Guru
}

export interface CopyrightNavLink {
  id: string;
  text: string;
  href: string;
}

export interface CopyrightIcon {
  id: string;
  src: string;
  alt: string;
  href?: string; // Optional link for seals/certifications
  isSeal?: boolean; // To identify the GCB Seal which has a different structure
}
