import { create } from "zustand";
import type { Currency } from "../types/currencyType";

import { currencies } from "../data/currencyData";

interface SelectedCurrencyState {
  depositAmount: number;
  setDepositAmount: (amount: number) => void;
  selectedCurrency: Currency;
  setSelectedCurrency: (currency: Currency) => void;
  isDropDownOpen: boolean;
  toggleDropDown: () => void;
}

export const useSelectedCurrencyInDepositStore = create<SelectedCurrencyState>(
  (set) => ({
    depositAmount: 25.0,
    setDepositAmount: (amount) => {
      let newAmount: number;

      // Check if the input is a string and attempt to parse it
      if (typeof amount === "string") {
        const parsedAmount = parseFloat(amount);
        // If parsedAmount is NaN (e.g., empty string or non-numeric), default to 0
        // Otherwise, use the parsed value
        newAmount = isNaN(parsedAmount) ? 0 : parsedAmount;
      } else {
        // If it's already a number, use it directly
        newAmount = amount;
      }

      // Ensure the new amount is not NaN, if it somehow still is, default to 0
      if (isNaN(newAmount)) {
        newAmount = 0;
      }

      set({ depositAmount: newAmount });
    },
    selectedCurrency: currencies[0],
    setSelectedCurrency: (currency) => set({ selectedCurrency: currency }),
    isDropDownOpen: false,
    toggleDropDown: () =>
      set((state) => ({ isDropDownOpen: !state.isDropDownOpen })),
  })
);
