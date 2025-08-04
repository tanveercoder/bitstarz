import { create } from "zustand";

interface FaqStore {
  expandedSections: string | null;
  setExpandedSection: (section: string | null) => void;
  activeQuestion: string | null;
  setActiveQuestion: (question: string | null) => void;
}

export const useFaqStore = create<FaqStore>((set) => ({
  expandedSections: "Most Popular",
  setExpandedSection: (section: string | null) =>
    set({ expandedSections: section }),
  activeQuestion: null,
  setActiveQuestion: (question: string | null) =>
    set({ activeQuestion: question }),
}));
