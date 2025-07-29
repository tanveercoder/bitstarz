import { create } from "zustand";

interface sidebarPanel {
  isTournamentOpen: boolean;
  openTournament: () => void;
  closeTournament: () => void;
  isHelpOpen: boolean;
  openHelp: () => void;
  closeHelp: () => void;
  expandLangSelector: boolean;
  toggleExpandLangSelector: () => void;
}
const useSidebarPanelStore = create<sidebarPanel>((set) => ({
  isTournamentOpen: false,
  openTournament: () => set({ isTournamentOpen: true }),
  closeTournament: () => set({ isTournamentOpen: false }),
  isHelpOpen: false,
  openHelp: () => set({ isHelpOpen: true }),
  closeHelp: () => set({ isHelpOpen: false }),
  expandLangSelector: false,
  toggleExpandLangSelector: () =>
    set((state) => ({
      expandLangSelector: !state.expandLangSelector,
    })),
}));

export default useSidebarPanelStore;
