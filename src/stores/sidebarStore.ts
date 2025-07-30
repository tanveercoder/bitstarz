import { create } from "zustand";

export interface SidebarState {
  isOpen: boolean;
  toggleSidebar: () => void;
  openSubMenus: Set<string>;
  toggleSubMenu: (itemText: string) => void;
  isSubMenuOpen: (itemText: string) => boolean;
}

const useSidebarStore = create<SidebarState>((set, get) => ({
  isOpen: false,
  openSubMenus: new Set<string>(),
  toggleSidebar: () => set((state) => ({ isOpen: !state.isOpen })),
  toggleSubMenu: (itemText) =>
    set((state) => {
      const newOpenSubMenus = new Set(state.openSubMenus); // Create a mutable copy of the Set
      console.log(itemText);
      if (!state.openSubMenus.has(itemText)) {
        newOpenSubMenus.add(itemText); // Add only the clicked item to open it
      }
      // If it was already open, newOpenSubMenus remains empty, effectively closing it.

      return { openSubMenus: newOpenSubMenus };
    }),

  // Helper function to check if a specific sub-menu is open
  isSubMenuOpen: (itemText) => get().openSubMenus.has(itemText),
}));

export default useSidebarStore;
