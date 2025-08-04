export interface BonusTermItem {
  type: "paragraph" | "list";
  content?: string;
  listItems?: string[];
  subList?: BonusTermItem[];
}

export interface BonusSection {
  title: string;
  items: BonusTermItem[];
}

export interface BonusTermsData {
  pageTitle: string;
  sections: BonusSection[];
  lastUpdated: string;
}
