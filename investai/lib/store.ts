"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  buyStockApi,
  fetchPortfolio,
  fetchTransactions,
  loginUser,
  registerUser,
  sellStockApi,
} from "./api";

export interface Stock {
  symbol: string;
  name: string;
  exchange: "NSE" | "BSE";
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  high52W: number;
  low52W: number;
  dayHigh: number;
  dayLow: number;
}

export interface Holding {
  symbol: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  investedValue: number;
  currentValue: number;
  profitLoss: number;
  profitLossPercent: number;
}

export interface Transaction {
  id: string;
  type: "BUY" | "SELL";
  symbol: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
  date: string;
  status: "COMPLETED" | "PENDING" | "FAILED";
}

export interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface Alert {
  id: string;
  symbol: string;
  type: "PRICE_ABOVE" | "PRICE_BELOW" | "STOP_LOSS";
  targetPrice: number;
  currentPrice: number;
  isActive: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  dematStatus: "PENDING" | "APPROVED" | "NOT_APPLIED";
  panNumber?: string;
  aadhaarNumber?: string;
}

interface AppState {
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  applyDemat: (pan: string, aadhaar: string) => void;
  loadUserData: () => Promise<void>;

  balance: number;
  investedAmount: number;
  holdings: Holding[];
  addHolding: (holding: Omit<Holding, "currentValue" | "profitLoss" | "profitLossPercent">) => void;
  updateHolding: (symbol: string, quantity: number, avgPrice: number) => void;
  removeHolding: (symbol: string) => void;

  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, "id" | "date">) => void;

  watchlist: WatchlistItem[];
  addToWatchlist: (item: WatchlistItem) => void;
  removeFromWatchlist: (symbol: string) => void;

  alerts: Alert[];
  addAlert: (alert: Omit<Alert, "id" | "createdAt">) => void;
  removeAlert: (id: string) => void;
  toggleAlert: (id: string) => void;

  buyStock: (symbol: string, name: string, quantity: number, price: number) => Promise<boolean>;
  sellStock: (symbol: string, quantity: number, price: number) => Promise<boolean>;

  theme: "light" | "dark";
  toggleTheme: () => void;
  currency: "INR" | "USD";
  defaultOrderType: "MARKET" | "LIMIT";
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  setCurrency: (currency: "INR" | "USD") => void;
  setDefaultOrderType: (type: "MARKET" | "LIMIT") => void;
  setRiskLevel: (level: "LOW" | "MEDIUM" | "HIGH") => void;
}

function saveToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) {
    localStorage.setItem("investai-token", token);
  } else {
    localStorage.removeItem("investai-token");
  }
}

async function refreshPortfolioState(set: (state: Partial<AppState>) => void) {
  const [portfolio, transactions] = await Promise.all([fetchPortfolio(), fetchTransactions()]);
  set({
    balance: portfolio.balance,
    investedAmount: portfolio.investedAmount,
    holdings: portfolio.holdings,
    transactions,
  });
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      token: null,
      user: null,
      login: async (email, password) => {
        try {
          const data = await loginUser(email, password);
          saveToken(data.token);
          set({
            isAuthenticated: true,
            token: data.token,
            user: { ...data.user, dematStatus: "APPROVED" },
            balance: data.user.balance,
          });
          await refreshPortfolioState(set);
          return true;
        } catch {
          return false;
        }
      },
      signup: async (name, email, password) => {
        try {
          const data = await registerUser(name, email, password);
          saveToken(data.token);
          set({
            isAuthenticated: true,
            token: data.token,
            user: { ...data.user, dematStatus: "NOT_APPLIED" },
            balance: data.user.balance,
          });
          await refreshPortfolioState(set);
          return true;
        } catch {
          return false;
        }
      },
      logout: () => {
        saveToken(null);
        set({
          isAuthenticated: false,
          token: null,
          user: null,
          balance: 100000,
          investedAmount: 0,
          holdings: [],
          transactions: [],
        });
      },
      updateUser: (userData) => {
        const { user } = get();
        if (user) set({ user: { ...user, ...userData } });
      },
      applyDemat: (pan, aadhaar) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, panNumber: pan, aadhaarNumber: aadhaar, dematStatus: "PENDING" } });
          setTimeout(() => {
            const currentUser = get().user;
            if (currentUser?.dematStatus === "PENDING") {
              set({ user: { ...currentUser, dematStatus: "APPROVED" } });
            }
          }, 3000);
        }
      },
      loadUserData: async () => {
        if (!get().isAuthenticated) return;
        const token = get().token;
        saveToken(token);
        try {
          await refreshPortfolioState(set);
        } catch {
          get().logout();
        }
      },

      balance: 100000,
      investedAmount: 0,
      holdings: [],
      addHolding: (holding) => {
        const currentValue = holding.quantity * holding.currentPrice;
        const profitLoss = currentValue - holding.investedValue;
        const profitLossPercent = holding.investedValue > 0 ? (profitLoss / holding.investedValue) * 100 : 0;
        set((state) => ({
          holdings: [...state.holdings, { ...holding, currentValue, profitLoss, profitLossPercent }],
        }));
      },
      updateHolding: (symbol, quantity, avgPrice) => {
        set((state) => ({
          holdings: state.holdings.map((holding) => {
            if (holding.symbol !== symbol) return holding;
            const investedValue = quantity * avgPrice;
            const currentValue = quantity * holding.currentPrice;
            const profitLoss = currentValue - investedValue;
            const profitLossPercent = investedValue > 0 ? (profitLoss / investedValue) * 100 : 0;
            return { ...holding, quantity, avgPrice, investedValue, currentValue, profitLoss, profitLossPercent };
          }),
        }));
      },
      removeHolding: (symbol) => {
        set((state) => ({ holdings: state.holdings.filter((holding) => holding.symbol !== symbol) }));
      },

      transactions: [],
      addTransaction: (transaction) => {
        const newTransaction: Transaction = { ...transaction, id: Date.now().toString(), date: new Date().toISOString() };
        set((state) => ({ transactions: [newTransaction, ...state.transactions] }));
      },

      watchlist: [],
      addToWatchlist: (item) => {
        set((state) => {
          if (state.watchlist.some((watch) => watch.symbol === item.symbol)) return state;
          return { watchlist: [...state.watchlist, item] };
        });
      },
      removeFromWatchlist: (symbol) => {
        set((state) => ({ watchlist: state.watchlist.filter((watch) => watch.symbol !== symbol) }));
      },

      alerts: [],
      addAlert: (alert) => {
        set((state) => ({
          alerts: [...state.alerts, { ...alert, id: Date.now().toString(), createdAt: new Date().toISOString() }],
        }));
      },
      removeAlert: (id) => {
        set((state) => ({ alerts: state.alerts.filter((alert) => alert.id !== id) }));
      },
      toggleAlert: (id) => {
        set((state) => ({
          alerts: state.alerts.map((alert) =>
            alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
          ),
        }));
      },

      buyStock: async (symbol, _name, quantity, price) => {
        try {
          await buyStockApi(symbol, quantity, price);
          await refreshPortfolioState(set);
          return true;
        } catch {
          return false;
        }
      },
      sellStock: async (symbol, quantity, price) => {
        try {
          await sellStockApi(symbol, quantity, price);
          await refreshPortfolioState(set);
          return true;
        } catch {
          return false;
        }
      },

      theme: "light",
      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === "light" ? "dark" : "light";
          if (typeof window !== "undefined") {
            document.documentElement.classList.toggle("dark", newTheme === "dark");
          }
          return { theme: newTheme };
        });
      },
      currency: "INR",
      defaultOrderType: "MARKET",
      riskLevel: "MEDIUM",
      setCurrency: (currency) => set({ currency }),
      setDefaultOrderType: (type) => set({ defaultOrderType: type }),
      setRiskLevel: (level) => set({ riskLevel: level }),
    }),
    {
      name: "investai-storage",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        token: state.token,
        user: state.user,
        balance: state.balance,
        investedAmount: state.investedAmount,
        holdings: state.holdings,
        transactions: state.transactions,
        watchlist: state.watchlist,
        alerts: state.alerts,
        theme: state.theme,
        currency: state.currency,
        defaultOrderType: state.defaultOrderType,
        riskLevel: state.riskLevel,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) saveToken(state.token);
      },
    }
  )
);
