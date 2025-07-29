import { create } from "zustand";
import type { User } from "../types/user";

interface AuthState {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  activeSection: string;
  setActiveSection: (sectionName: string) => void;
  isAuthenticated: boolean;
  user: User | null;
  setUser: (user: User | null) => void;
}

const useAuthStore = create<AuthState>((set) => ({
  isOpen: false,
  openModal: () => set({ isOpen: true }),
  closeModal: () => set({ isOpen: false }),
  activeSection: "signUp",
  setActiveSection: (sectionName) => {
    set((state) => {
      console.log(`current Section is ${state.activeSection}`);
      console.log(`changing section to ${sectionName}`);
      return { activeSection: sectionName };
    });
  },
  isAuthenticated: false,
  user: null,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
}));

export default useAuthStore;
