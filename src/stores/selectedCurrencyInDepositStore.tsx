import { create } from "zustand";
import type { Currency } from "../types/currencyType";
import { cryptoCoins } from "../data/cyptoCoins";

interface SelectedCurrencyState {
  selectedCurrency: Currency;
  setSelectedCurrency: (currency: Currency) => void;
}

export const useSelectedCurrencyInDepositStore = create<SelectedCurrencyState>(
  (set) => ({
    selectedCurrency: cryptoCoins[0],
    setSelectedCurrency: (currency) => set({ selectedCurrency: currency }),
  })
);
