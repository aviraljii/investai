"use client";

import { useState } from "react";
import { Eye, Plus, Trash2, TrendingUp, TrendingDown, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { stocks } from "@/lib/data";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function WatchlistPage() {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useAppStore();
  const [selectedStock, setSelectedStock] = useState("");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const handleAddStock = () => {
    if (!selectedStock) {
      toast.error("Please select a stock");
      return;
    }

    const stock = stocks.find((s) => s.symbol === selectedStock);
    if (!stock) return;

    if (watchlist.some((w) => w.symbol === stock.symbol)) {
      toast.info("Already in watchlist", {
        description: `${stock.symbol} is already in your watchlist.`,
      });
      return;
    }

    addToWatchlist({
      symbol: stock.symbol,
      name: stock.name,
      price: stock.price,
      change: stock.change,
      changePercent: stock.changePercent,
    });

    toast.success("Added to watchlist", {
      description: `${stock.symbol} has been added to your watchlist.`,
    });
    setSelectedStock("");
  };

  const handleRemoveStock = (symbol: string) => {
    removeFromWatchlist(symbol);
    toast.success("Removed from watchlist", {
      description: `${symbol} has been removed from your watchlist.`,
    });
  };

  const availableStocks = stocks.filter(
    (s) => !watchlist.some((w) => w.symbol === s.symbol)
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Watchlist</h1>
        <p className="text-muted-foreground">Track your favorite stocks</p>
      </div>

      {/* Add to Watchlist */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">Add Stock to Watchlist</CardTitle>
          <CardDescription>Select a stock to track its price</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Select value={selectedStock} onValueChange={setSelectedStock}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select a stock" />
              </SelectTrigger>
              <SelectContent>
                {availableStocks.map((stock) => (
                  <SelectItem key={stock.symbol} value={stock.symbol}>
                    {stock.symbol} - {stock.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={handleAddStock}>
              <Plus className="mr-2 h-4 w-4" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Watchlist Grid */}
      {watchlist.length === 0 ? (
        <Card className="bg-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Eye className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-medium text-card-foreground">No stocks in watchlist</h3>
            <p className="mt-1 text-muted-foreground">Add stocks to track their prices</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {watchlist.map((item) => {
            const stock = stocks.find((s) => s.symbol === item.symbol);
            const currentPrice = stock?.price || item.price;
            const change = stock?.change || item.change;
            const changePercent = stock?.changePercent || item.changePercent;

            return (
              <Card key={item.symbol} className="bg-card">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-bold text-card-foreground">{item.symbol}</p>
                      <p className="text-xs text-muted-foreground">{item.name}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => handleRemoveStock(item.symbol)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="mt-4">
                    <p className="text-2xl font-bold text-card-foreground">
                      {formatCurrency(currentPrice)}
                    </p>
                    <div className={cn(
                      "mt-1 flex items-center gap-1 text-sm font-medium",
                      change >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {change >= 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      <span>
                        {change >= 0 ? "+" : ""}{change.toFixed(2)} ({changePercent.toFixed(2)}%)
                      </span>
                    </div>
                  </div>

                  {stock && (
                    <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded bg-secondary/50 p-2">
                        <p className="text-muted-foreground">Day High</p>
                        <p className="font-medium text-card-foreground">{formatCurrency(stock.dayHigh)}</p>
                      </div>
                      <div className="rounded bg-secondary/50 p-2">
                        <p className="text-muted-foreground">Day Low</p>
                        <p className="font-medium text-card-foreground">{formatCurrency(stock.dayLow)}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
