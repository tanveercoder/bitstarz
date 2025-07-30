export interface AboutUsBadgeData {
  char_src: string;
  char_alt: string;
  badge_src: string;
  badge_alt: string;
}

export interface DescriptionParagraph {
  type: "paragraph";
  content: string;
}

export interface DescriptionLink {
  type: "link";
  text: string;
  href: string;
}

export type DescriptionItem = DescriptionParagraph | DescriptionLink;

export interface AboutUsColumnData {
  title: string;
  description: DescriptionItem[];
}
