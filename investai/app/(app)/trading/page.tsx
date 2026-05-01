"use client";

import { useEffect, useState } from "react";
import { ArrowUpCircle, ArrowDownCircle, Wallet, TrendingUp, TrendingDown, Info } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { stocks } from "@/lib/data";
import { useAppStore } from "@/lib/store";
import { fetchStocks } from "@/lib/api";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function TradingPage() {
  const { balance, holdings, buyStock, sellStock, defaultOrderType, transactions } = useAppStore();
  const [marketStocks, setMarketStocks] = useState(stocks);
  const [selectedSymbol, setSelectedSymbol] = useState(stocks[0].symbol);
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [orderType, setOrderType] = useState<"MARKET" | "LIMIT">(defaultOrderType);

  useEffect(() => {
    fetchStocks()
      .then((data) => {
        if (data.length > 0) {
          setMarketStocks(data);
          setSelectedSymbol((current) => current || data[0].symbol);
        }
      })
      .catch(() => undefined);
  }, []);

  const selectedStock = marketStocks.find((s) => s.symbol === selectedSymbol) || marketStocks[0] || stocks[0];
  const holding = holdings.find((h) => h.symbol === selectedSymbol);

  const marketPrice = selectedStock.price;
  const orderPrice = orderType === "MARKET" ? marketPrice : Number(price) || marketPrice;
  const totalAmount = (Number(quantity) || 0) * orderPrice;

  const canBuy = totalAmount > 0 && totalAmount <= balance;
  const canSell = holding && Number(quantity) > 0 && Number(quantity) <= holding.quantity;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleBuy = async () => {
    const qty = Number(quantity);
    if (!qty || qty <= 0) {
      toast.error("Invalid quantity", { description: "Please enter a valid quantity." });
      return;
    }
    if (totalAmount > balance) {
      toast.error("Insufficient balance", { description: "You do not have enough balance for this order." });
      return;
    }

    const success = await buyStock(selectedSymbol, selectedStock.name, qty, orderPrice);
    if (success) {
      toast.success("Order placed!", {
        description: `Bought ${qty} shares of ${selectedSymbol} at ${formatCurrency(orderPrice)}`,
      });
      setQuantity("");
      setPrice("");
    } else {
      toast.error("Order failed", { description: "Something went wrong. Please try again." });
    }
  };

  const handleSell = async () => {
    const qty = Number(quantity);
    if (!qty || qty <= 0) {
      toast.error("Invalid quantity", { description: "Please enter a valid quantity." });
      return;
    }
    if (!holding || qty > holding.quantity) {
      toast.error("Insufficient holdings", { description: "You do not have enough shares to sell." });
      return;
    }

    const success = await sellStock(selectedSymbol, qty, orderPrice);
    if (success) {
      toast.success("Order placed!", {
        description: `Sold ${qty} shares of ${selectedSymbol} at ${formatCurrency(orderPrice)}`,
      });
      setQuantity("");
      setPrice("");
    } else {
      toast.error("Order failed", { description: "Something went wrong. Please try again." });
    }
  };

  const recentTrades = transactions.filter((t) => t.symbol === selectedSymbol).slice(0, 5);

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Trading</h1>
        <p className="text-muted-foreground">Buy and sell stocks with virtual money</p>
      </div>

      {/* Balance Card */}
      <Card className="overflow-hidden border-0 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg">
        <CardContent className="flex items-center gap-4 p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20">
            <Wallet className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm font-medium opacity-90">Available Balance</p>
            <p className="text-3xl font-bold">{formatCurrency(balance)}</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Order Panel */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Place Order</CardTitle>
              <CardDescription>Select a stock and place your order</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-5">
                {/* Stock Selection */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Select Stock</label>
                    <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
                      <SelectTrigger className="h-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {marketStocks.map((stock) => (
                          <SelectItem key={stock.symbol} value={stock.symbol}>
                            <span className="font-medium">{stock.symbol}</span>
                            <span className="ml-2 text-muted-foreground">- {stock.name}</span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Order Type</label>
                    <Select value={orderType} onValueChange={(v) => setOrderType(v as "MARKET" | "LIMIT")}>
                      <SelectTrigger className="h-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MARKET">Market Order</SelectItem>
                        <SelectItem value="LIMIT">Limit Order</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Stock Info */}
                <div className="rounded-xl bg-muted/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-foreground">{selectedStock.symbol}</p>
                      <p className="text-sm text-muted-foreground">{selectedStock.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-foreground">{formatCurrency(marketPrice)}</p>
                      <Badge
                        variant="outline"
                        className={cn(
                          "border-0 text-xs font-semibold",
                          selectedStock.change >= 0
                            ? "bg-success/20 text-success"
                            : "bg-destructive/20 text-destructive"
                        )}
                      >
                        {selectedStock.change >= 0 ? "+" : ""}{selectedStock.changePercent.toFixed(2)}%
                      </Badge>
                    </div>
                  </div>
                  {holding && (
                    <div className="mt-3 flex items-center gap-2 border-t border-border/50 pt-3">
                      <Info className="h-4 w-4 text-primary" />
                      <p className="text-sm text-muted-foreground">
                        You own <span className="font-semibold text-foreground">{holding.quantity}</span> shares at avg. <span className="font-semibold text-foreground">{formatCurrency(holding.avgPrice)}</span>
                      </p>
                    </div>
                  )}
                </div>

                {/* Quantity and Price */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Quantity</label>
                    <Input
                      type="number"
                      placeholder="Enter quantity"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      min="1"
                      className="h-10"
                    />
                  </div>
                  {orderType === "LIMIT" && (
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-foreground">Price</label>
                      <Input
                        type="number"
                        placeholder="Enter price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        min="0.01"
                        step="0.01"
                        className="h-10"
                      />
                    </div>
                  )}
                </div>

                {/* Order Summary */}
                {Number(quantity) > 0 && (
                  <div className="rounded-xl border border-border bg-muted/30 p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-muted-foreground">Order Value</span>
                      <span className="text-xl font-bold text-foreground">{formatCurrency(totalAmount)}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Price per share</span>
                      <span className="font-medium text-foreground">{formatCurrency(orderPrice)}</span>
                    </div>
                    {!canBuy && totalAmount > balance && (
                      <p className="mt-3 text-sm text-destructive">
                        Insufficient balance. You need {formatCurrency(totalAmount - balance)} more.
                      </p>
                    )}
                  </div>
                )}

                {/* Buy/Sell Buttons */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <Button
                    onClick={handleBuy}
                    disabled={!canBuy}
                    className="h-12 bg-success text-success-foreground shadow-sm hover:bg-success/90"
                    size="lg"
                  >
                    <ArrowUpCircle className="mr-2 h-5 w-5" />
                    BUY
                  </Button>
                  <Button
                    onClick={handleSell}
                    disabled={!canSell}
                    variant="destructive"
                    className="h-12 shadow-sm"
                    size="lg"
                  >
                    <ArrowDownCircle className="mr-2 h-5 w-5" />
                    SELL
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Holdings & Recent Trades */}
        <div className="flex flex-col gap-6">
          {/* Current Holdings */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Your Holdings</CardTitle>
              <CardDescription>{holdings.length} positions</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {holdings.length === 0 ? (
                <div className="px-4 pb-4">
                  <p className="text-center text-sm text-muted-foreground">No holdings yet. Start trading!</p>
                </div>
              ) : (
                <ScrollArea className="h-[250px] px-4 pb-4">
                  <div className="flex flex-col gap-2">
                    {holdings.map((h) => (
                      <button
                        key={h.symbol}
                        onClick={() => setSelectedSymbol(h.symbol)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg p-3 text-left transition-all",
                          h.symbol === selectedSymbol
                            ? "bg-primary/10 ring-1 ring-primary"
                            : "bg-muted/50 hover:bg-muted"
                        )}
                      >
                        <div>
                          <p className="font-semibold text-foreground">{h.symbol}</p>
                          <p className="text-xs text-muted-foreground">{h.quantity} shares</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-foreground">{formatCurrency(h.currentValue)}</p>
                          <Badge
                            variant="outline"
                            className={cn(
                              "border-0 text-[10px] font-semibold",
                              h.profitLoss >= 0
                                ? "bg-success/20 text-success"
                                : "bg-destructive/20 text-destructive"
                            )}
                          >
                            {h.profitLoss >= 0 ? "+" : ""}{h.profitLossPercent.toFixed(2)}%
                          </Badge>
                        </div>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>

          {/* Recent Trades for Selected Stock */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recent Trades</CardTitle>
              <CardDescription>For {selectedSymbol}</CardDescription>
            </CardHeader>
            <CardContent>
              {recentTrades.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">No trades for this stock</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {recentTrades.map((t) => (
                    <div key={t.id} className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "flex h-7 w-7 items-center justify-center rounded-full",
                          t.type === "BUY" ? "bg-success/20" : "bg-destructive/20"
                        )}>
                          {t.type === "BUY" ? (
                            <TrendingUp className="h-3.5 w-3.5 text-success" />
                          ) : (
                            <TrendingDown className="h-3.5 w-3.5 text-destructive" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{t.quantity} @ {formatCurrency(t.price)}</p>
                          <p className="text-[10px] text-muted-foreground">{formatCurrency(t.total)}</p>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(t.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
