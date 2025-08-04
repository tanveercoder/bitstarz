export interface ListItem {
  type: "paragraph" | "list";
  content?: string;
  listItems?: string[]; // For ordered lists
}

export interface Section {
  title: string;
  items: ListItem[];
}

export interface PrivacyPolicyData {
  pageTitle: string;
  sections: Section[];
  effectiveDate: string;
  lastUpdated: string;
  contactEmail: string;
}
