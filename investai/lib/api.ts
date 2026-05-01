import axios from "axios";
import type { Holding, Stock, Transaction, User } from "./store";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
export const AI_API_URL = process.env.NEXT_PUBLIC_AI_API_URL || "http://localhost:8000";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("investai-token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export interface AuthResponse {
  token: string;
  user: User & { balance: number };
}

export interface PortfolioResponse {
  balance: number;
  investedAmount: number;
  holdings: Holding[];
}

export interface PredictionResponse {
  symbol: string;
  recommendation: "BUY" | "SELL" | "HOLD";
  confidence: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  analysis: string;
}

export async function registerUser(name: string, email: string, password: string) {
  const { data } = await api.post<AuthResponse>("/auth/register", { name, email, password });
  return data;
}

export async function loginUser(email: string, password: string) {
  const { data } = await api.post<AuthResponse>("/auth/login", { email, password });
  return data;
}

export async function fetchStocks() {
  const { data } = await api.get<Array<Stock & { _id?: string }>>("/stocks");
  return data.map((stock) => ({
    ...stock,
    exchange: stock.exchange || "NSE",
    changePercent: stock.changePercent ?? (stock.price ? (stock.change / stock.price) * 100 : 0),
    high52W: stock.high52W || Math.round(stock.price * 1.15),
    low52W: stock.low52W || Math.round(stock.price * 0.85),
    dayHigh: stock.dayHigh || Math.round(stock.price * 1.01),
    dayLow: stock.dayLow || Math.round(stock.price * 0.99),
  }));
}

export async function fetchPortfolio() {
  const { data } = await api.get<PortfolioResponse>("/portfolio");
  return data;
}

export async function fetchTransactions() {
  const { data } = await api.get<Transaction[]>("/transactions");
  return data;
}

export async function buyStockApi(stockName: string, quantity: number, price: number) {
  const { data } = await api.post("/trade/buy", { stockName, quantity, price });
  return data;
}

export async function sellStockApi(stockName: string, quantity: number, price: number) {
  const { data } = await api.post("/trade/sell", { stockName, quantity, price });
  return data;
}

export async function fetchPrediction(symbol: string, price?: number, change?: number) {
  const { data } = await axios.post<PredictionResponse>(`${AI_API_URL}/predict`, {
    symbol,
    price,
    change,
  });
  return data;
}
