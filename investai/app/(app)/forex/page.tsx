"use client";

import { useState } from "react";
import { ArrowRightLeft, DollarSign, TrendingUp, TrendingDown, RefreshCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { forexRates } from "@/lib/data";
import { cn } from "@/lib/utils";

const currencies = [
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", flag: "🇨🇦" },
];

export default function ForexPage() {
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");

  const getExchangeRate = (from: string, to: string): number => {
    if (from === to) return 1;
    
    // Get rate to INR
    const fromToINR = from === "INR" ? 1 : (forexRates.find((r) => r.from === from)?.rate || 1);
    const toToINR = to === "INR" ? 1 : (forexRates.find((r) => r.from === to)?.rate || 1);
    
    // Convert
    return fromToINR / toToINR;
  };

  const exchangeRate = getExchangeRate(fromCurrency, toCurrency);
  const convertedAmount = (Number(amount) || 0) * exchangeRate;

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const fromCurrencyData = currencies.find((c) => c.code === fromCurrency);
  const toCurrencyData = currencies.find((c) => c.code === toCurrency);

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Forex Converter</h1>
        <p className="text-muted-foreground">Convert currencies with live exchange rates</p>
      </div>

      {/* Converter Card */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <ArrowRightLeft className="h-5 w-5 text-primary" />
            Currency Converter
          </CardTitle>
          <CardDescription>Enter an amount to convert</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-[1fr,auto,1fr]">
              {/* From Currency */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-card-foreground">From</label>
                <Select value={fromCurrency} onValueChange={setFromCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency.code} value={currency.code}>
                        <div className="flex items-center gap-2">
                          <span>{currency.flag}</span>
                          <span>{currency.code}</span>
                          <span className="text-muted-foreground">- {currency.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="text-2xl font-bold"
                />
              </div>

              {/* Swap Button */}
              <div className="flex items-center justify-center">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={swapCurrencies}
                  className="mt-6 h-12 w-12 rounded-full"
                >
                  <RefreshCw className="h-5 w-5" />
                </Button>
              </div>

              {/* To Currency */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-card-foreground">To</label>
                <Select value={toCurrency} onValueChange={setToCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency.code} value={currency.code}>
                        <div className="flex items-center gap-2">
                          <span>{currency.flag}</span>
                          <span>{currency.code}</span>
                          <span className="text-muted-foreground">- {currency.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex h-[52px] items-center rounded-md border border-input bg-secondary/50 px-3 text-2xl font-bold text-card-foreground">
                  {convertedAmount.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </div>
              </div>
            </div>

            {/* Exchange Rate Info */}
            <div className="rounded-lg bg-secondary/50 p-4 text-center">
              <p className="text-sm text-muted-foreground">Exchange Rate</p>
              <p className="text-lg font-bold text-card-foreground">
                1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                1 {toCurrency} = {(1 / exchangeRate).toFixed(4)} {fromCurrency}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exchange Rates Table */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">Live Exchange Rates</CardTitle>
          <CardDescription>Current rates against Indian Rupee (INR)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {forexRates.map((rate) => {
              const currency = currencies.find((c) => c.code === rate.from);
              const isPositive = Math.random() > 0.5; // Simulated change
              const changePercent = (Math.random() * 0.5).toFixed(2);

              return (
                <Card key={rate.from} className="bg-secondary/30">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{currency?.flag}</span>
                        <div>
                          <p className="font-bold text-card-foreground">{rate.from}/INR</p>
                          <p className="text-xs text-muted-foreground">{currency?.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-card-foreground">
                          ₹{rate.rate.toFixed(2)}
                        </p>
                        <p className={cn(
                          "flex items-center justify-end gap-1 text-xs font-medium",
                          isPositive ? "text-success" : "text-destructive"
                        )}>
                          {isPositive ? (
                            <TrendingUp className="h-3 w-3" />
                          ) : (
                            <TrendingDown className="h-3 w-3" />
                          )}
                          {isPositive ? "+" : "-"}{changePercent}%
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Conversion Table */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">Quick Conversion Reference</CardTitle>
          <CardDescription>Common amount conversions for {fromCurrency} to {toCurrency}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left text-sm text-muted-foreground">
                  <th className="pb-3 font-medium">{fromCurrencyData?.flag} {fromCurrency}</th>
                  <th className="pb-3 text-right font-medium">{toCurrencyData?.flag} {toCurrency}</th>
                </tr>
              </thead>
              <tbody>
                {[1, 10, 50, 100, 500, 1000, 5000, 10000].map((amt) => (
                  <tr key={amt} className="border-b border-border/50">
                    <td className="py-3 font-medium text-card-foreground">
                      {fromCurrencyData?.symbol}{amt.toLocaleString()}
                    </td>
                    <td className="py-3 text-right font-medium text-card-foreground">
                      {toCurrencyData?.symbol}{(amt * exchangeRate).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
