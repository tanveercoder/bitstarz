export interface DescriptionText {
  type: "text";
  content: string;
}

export interface DescriptionLink {
  type: "link";
  text: string;
  href: string;
}

export type DescriptionItem = DescriptionText | DescriptionLink;

export interface VIPCardData {
  image_src: string;
  image_alt: string;
  title: string;
  description: DescriptionItem[];
}
