import { create } from "zustand";

export interface SidebarState {
  isOpen: boolean;
  toggleSidebar: () => void;
  openSubMenus: Record<string, boolean>;
  toggleSubMenu: (itemText: string) => void;
}

const useSidebarStore = create<SidebarState>((set, get) => ({
  isOpen: false,
  openSubMenus: {},
  toggleSidebar: () => set((state) => ({ isOpen: !state.isOpen })),
  toggleSubMenu: (itemText) =>
    set((state) => ({
      openSubMenus: {
        ...state.openSubMenus,
        [itemText]: !state.openSubMenus[itemText],
      },
    })),
}));

export default useSidebarStore;
