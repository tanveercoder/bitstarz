// --- Data Structure Definitions ---
export interface ContentItem {
  type: "text" | "link";
  value: string;
  href?: string; // Only for type 'link'
}

export interface ParagraphContent {
  type: "paragraph";
  content: ContentItem[];
}

export interface Section {
  title?: string | null; // Optional for sections without a direct heading (e.g., nested lists of points)
  level: number; // To determine heading tag (h2, h3, h4) or list indentation
  items: (ParagraphContent | Section)[]; // Can contain paragraphs or nested sections
}

export interface TermsData {
  pageTitle: string;
  sections: Section[];
}
