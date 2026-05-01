"use client";

import { useState } from "react";
import { Bitcoin, TrendingUp, TrendingDown, ArrowUpCircle, ArrowDownCircle, Wallet } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cryptoData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Generate mock price history
const generatePriceHistory = (basePrice: number) => {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    price: basePrice * (0.98 + Math.random() * 0.04),
  }));
};

export default function CryptoPage() {
  const [selectedCrypto, setSelectedCrypto] = useState(cryptoData[0]);
  const [quantity, setQuantity] = useState("");
  const [cryptoBalance, setCryptoBalance] = useState<Record<string, number>>({});
  const [inrBalance, setInrBalance] = useState(50000);

  const priceHistory = generatePriceHistory(selectedCrypto.price);

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} L`;
    }
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleBuy = () => {
    const qty = Number(quantity);
    if (!qty || qty <= 0) {
      toast.error("Invalid quantity");
      return;
    }

    const total = qty * selectedCrypto.price;
    if (total > inrBalance) {
      toast.error("Insufficient balance");
      return;
    }

    setInrBalance((prev) => prev - total);
    setCryptoBalance((prev) => ({
      ...prev,
      [selectedCrypto.symbol]: (prev[selectedCrypto.symbol] || 0) + qty,
    }));
    toast.success(`Bought ${qty} ${selectedCrypto.symbol}`, {
      description: `Total: ${formatCurrency(total)}`,
    });
    setQuantity("");
  };

  const handleSell = () => {
    const qty = Number(quantity);
    if (!qty || qty <= 0) {
      toast.error("Invalid quantity");
      return;
    }

    const currentHolding = cryptoBalance[selectedCrypto.symbol] || 0;
    if (qty > currentHolding) {
      toast.error("Insufficient holdings");
      return;
    }

    const total = qty * selectedCrypto.price;
    setInrBalance((prev) => prev + total);
    setCryptoBalance((prev) => ({
      ...prev,
      [selectedCrypto.symbol]: prev[selectedCrypto.symbol] - qty,
    }));
    toast.success(`Sold ${qty} ${selectedCrypto.symbol}`, {
      description: `Total: ${formatCurrency(total)}`,
    });
    setQuantity("");
  };

  const orderValue = (Number(quantity) || 0) * selectedCrypto.price;
  const holding = cryptoBalance[selectedCrypto.symbol] || 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Crypto Market</h1>
        <p className="text-muted-foreground">Trade popular cryptocurrencies</p>
      </div>

      {/* Balance Card */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="flex items-center gap-4 p-6">
          <Wallet className="h-10 w-10" />
          <div>
            <p className="text-sm opacity-80">Available Balance</p>
            <p className="text-3xl font-bold">{formatCurrency(inrBalance)}</p>
          </div>
        </CardContent>
      </Card>

      {/* Crypto Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cryptoData.map((crypto) => (
          <Card
            key={crypto.symbol}
            className={cn(
              "cursor-pointer transition-all",
              selectedCrypto.symbol === crypto.symbol
                ? "border-primary bg-primary/5"
                : "bg-card hover:border-primary/50"
            )}
            onClick={() => setSelectedCrypto(crypto)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warning/20">
                    <Bitcoin className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="font-bold text-card-foreground">{crypto.symbol}</p>
                    <p className="text-xs text-muted-foreground">{crypto.name}</p>
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <p className="text-lg font-bold text-card-foreground">{formatCurrency(crypto.price)}</p>
                <p className={cn(
                  "flex items-center gap-1 text-sm font-medium",
                  crypto.change >= 0 ? "text-success" : "text-destructive"
                )}>
                  {crypto.change >= 0 ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  {crypto.change >= 0 ? "+" : ""}{crypto.changePercent.toFixed(2)}%
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Price Chart */}
        <div className="lg:col-span-2">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                {selectedCrypto.symbol} Price Chart
              </CardTitle>
              <CardDescription>24-hour price movement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={priceHistory}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="time" className="text-xs fill-muted-foreground" />
                    <YAxis
                      domain={["dataMin - 1000", "dataMax + 1000"]}
                      className="text-xs fill-muted-foreground"
                      tickFormatter={(value) => formatCurrency(value)}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [formatCurrency(value), "Price"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke={selectedCrypto.change >= 0 ? "hsl(var(--success))" : "hsl(var(--destructive))"}
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trading Panel */}
        <div>
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground">Trade {selectedCrypto.symbol}</CardTitle>
              <CardDescription>Buy or sell {selectedCrypto.name}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {/* Current Price */}
              <div className="rounded-lg bg-secondary/50 p-4 text-center">
                <p className="text-sm text-muted-foreground">Current Price</p>
                <p className="text-2xl font-bold text-card-foreground">
                  {formatCurrency(selectedCrypto.price)}
                </p>
                <p className={cn(
                  "text-sm font-medium",
                  selectedCrypto.change >= 0 ? "text-success" : "text-destructive"
                )}>
                  {selectedCrypto.change >= 0 ? "+" : ""}{formatCurrency(selectedCrypto.change)} ({selectedCrypto.changePercent.toFixed(2)}%)
                </p>
              </div>

              {/* Holdings */}
              {holding > 0 && (
                <div className="rounded-lg border border-border p-3">
                  <p className="text-sm text-muted-foreground">Your Holdings</p>
                  <p className="font-medium text-card-foreground">
                    {holding.toFixed(6)} {selectedCrypto.symbol}
                  </p>
                  <p className="text-sm text-success">
                    ≈ {formatCurrency(holding * selectedCrypto.price)}
                  </p>
                </div>
              )}

              {/* Quantity Input */}
              <div>
                <label className="mb-2 block text-sm font-medium text-card-foreground">
                  Quantity ({selectedCrypto.symbol})
                </label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  step="0.000001"
                />
              </div>

              {/* Order Value */}
              {Number(quantity) > 0 && (
                <div className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Order Value</span>
                    <span className="font-bold text-card-foreground">{formatCurrency(orderValue)}</span>
                  </div>
                </div>
              )}

              {/* Buy/Sell Buttons */}
              <div className="grid gap-2 sm:grid-cols-2">
                <Button
                  onClick={handleBuy}
                  disabled={!quantity || Number(quantity) <= 0 || orderValue > inrBalance}
                  className="bg-success text-success-foreground hover:bg-success/90"
                >
                  <ArrowUpCircle className="mr-2 h-4 w-4" />
                  BUY
                </Button>
                <Button
                  onClick={handleSell}
                  disabled={!quantity || Number(quantity) <= 0 || Number(quantity) > holding}
                  variant="destructive"
                >
                  <ArrowDownCircle className="mr-2 h-4 w-4" />
                  SELL
                </Button>
              </div>

              {/* Market Info */}
              <div className="grid grid-cols-2 gap-2 rounded-lg bg-secondary/50 p-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Market Cap</p>
                  <p className="font-medium text-card-foreground">{selectedCrypto.marketCap}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">24h Volume</p>
                  <p className="font-medium text-card-foreground">{selectedCrypto.volume24h}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
