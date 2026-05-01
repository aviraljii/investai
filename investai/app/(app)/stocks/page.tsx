"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, TrendingUp, AlertTriangle, Eye, ShoppingCart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { stocks, stockPriceHistory, getAIPrediction } from "@/lib/data";
import { useAppStore } from "@/lib/store";
import { fetchPrediction, fetchStocks, type PredictionResponse } from "@/lib/api";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Link from "next/link";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function StocksPage() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [marketStocks, setMarketStocks] = useState(stocks);
  const [selectedStock, setSelectedStock] = useState(stocks[0]);
  const [aiPrediction, setAiPrediction] = useState<PredictionResponse | null>(null);
  const { addToWatchlist, watchlist } = useAppStore();

  const filteredStocks = useMemo(() => {
    if (!searchQuery.trim()) return marketStocks;
    const query = searchQuery.toLowerCase();
    return marketStocks.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(query) ||
        stock.name.toLowerCase().includes(query)
    );
  }, [marketStocks, searchQuery]);

  useEffect(() => {
    fetchStocks()
      .then((data) => {
        if (data.length > 0) {
          setMarketStocks(data);
          setSelectedStock(data[0]);
        }
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    setAiPrediction(null);
    fetchPrediction(selectedStock.symbol, selectedStock.price, selectedStock.change)
      .then(setAiPrediction)
      .catch(() => setAiPrediction(getAIPrediction(selectedStock.symbol)));
  }, [selectedStock]);

  const prediction = aiPrediction || getAIPrediction(selectedStock.symbol);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const handleAddToWatchlist = (stock: typeof stocks[0]) => {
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
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Stock Market</h1>
          <p className="text-muted-foreground">Browse and analyze NSE/BSE stocks</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search stocks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Stock List */}
        <div className="lg:col-span-4">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">All Stocks</CardTitle>
              <CardDescription>{filteredStocks.length} stocks found</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[600px] px-4 pb-4">
                <div className="flex flex-col gap-2">
                  {filteredStocks.map((stock) => (
                    <button
                      key={stock.symbol}
                      onClick={() => setSelectedStock(stock)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg p-3 text-left transition-all",
                        selectedStock.symbol === stock.symbol
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-muted/50 hover:bg-muted"
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{stock.symbol}</p>
                        <p className={cn(
                          "truncate text-xs",
                          selectedStock.symbol === stock.symbol
                            ? "text-primary-foreground/70"
                            : "text-muted-foreground"
                        )}>
                          {stock.name}
                        </p>
                      </div>
                      <div className="ml-3 text-right">
                        <p className="font-medium">{formatCurrency(stock.price)}</p>
                        <Badge
                          variant="outline"
                          className={cn(
                            "mt-0.5 border-0 text-[10px] font-semibold",
                            stock.change >= 0
                              ? "bg-success/20 text-success"
                              : "bg-destructive/20 text-destructive"
                          )}
                        >
                          {stock.change >= 0 ? "+" : ""}{stock.changePercent.toFixed(2)}%
                        </Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Stock Details */}
        <div className="lg:col-span-8">
          <div className="flex flex-col gap-6">
            {/* Stock Info Card */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-xl">{selectedStock.symbol}</CardTitle>
                      <Badge variant="secondary" className="text-[10px]">
                        {selectedStock.exchange}
                      </Badge>
                    </div>
                    <CardDescription className="mt-0.5">{selectedStock.name}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddToWatchlist(selectedStock)}
                    >
                      <Eye className="mr-1.5 h-4 w-4" />
                      Watch
                    </Button>
                    <Button size="sm" asChild>
                      <Link href={`/trading?symbol=${selectedStock.symbol}`}>
                        <ShoppingCart className="mr-1.5 h-4 w-4" />
                        Trade
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-xs font-medium text-muted-foreground">Current Price</p>
                    <p className="mt-1 text-xl font-bold text-foreground">
                      {formatCurrency(selectedStock.price)}
                    </p>
                    <Badge
                      variant="outline"
                      className={cn(
                        "mt-1 border-0 text-xs font-semibold",
                        selectedStock.change >= 0
                          ? "bg-success/20 text-success"
                          : "bg-destructive/20 text-destructive"
                      )}
                    >
                      {selectedStock.change >= 0 ? "+" : ""}{selectedStock.change.toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
                    </Badge>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-xs font-medium text-muted-foreground">Volume</p>
                    <p className="mt-1 text-lg font-bold text-foreground">
                      {(selectedStock.volume / 1000000).toFixed(2)}M
                    </p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-xs font-medium text-muted-foreground">52W High</p>
                    <p className="mt-1 text-lg font-bold text-foreground">
                      {formatCurrency(selectedStock.high52W)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-xs font-medium text-muted-foreground">52W Low</p>
                    <p className="mt-1 text-lg font-bold text-foreground">
                      {formatCurrency(selectedStock.low52W)}
                    </p>
                  </div>
                </div>

                {/* Day Range */}
                <div className="mt-4 rounded-lg bg-muted/30 p-3">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-muted-foreground">Day Low: {formatCurrency(selectedStock.dayLow)}</span>
                    <span className="text-muted-foreground">Day High: {formatCurrency(selectedStock.dayHigh)}</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{
                        width: `${((selectedStock.price - selectedStock.dayLow) / (selectedStock.dayHigh - selectedStock.dayLow)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Price Chart */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Price Chart</CardTitle>
                <CardDescription>Intraday price movement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={stockPriceHistory} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                      <XAxis 
                        dataKey="time" 
                        tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} 
                        axisLine={{ stroke: "hsl(var(--border))" }}
                      />
                      <YAxis
                        domain={["dataMin - 10", "dataMax + 10"]}
                        tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                        tickFormatter={(value) => `₹${value}`}
                        axisLine={{ stroke: "hsl(var(--border))" }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        }}
                        formatter={(value: number) => [formatCurrency(value), "Price"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke={selectedStock.change >= 0 ? "hsl(var(--success))" : "hsl(var(--destructive))"}
                        strokeWidth={2.5}
                        dot={false}
                        activeDot={{ r: 6, stroke: "white", strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* AI Prediction */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
                    <TrendingUp className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">AI Prediction</CardTitle>
                    <CardDescription>Machine learning-based analysis</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-xs font-medium text-muted-foreground">Recommendation</p>
                    <Badge className={cn(
                      "mt-2 text-sm font-bold",
                      prediction.recommendation === "BUY" && "bg-success text-success-foreground",
                      prediction.recommendation === "SELL" && "bg-destructive text-destructive-foreground",
                      prediction.recommendation === "HOLD" && "bg-warning text-warning-foreground"
                    )}>
                      {prediction.recommendation}
                    </Badge>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-xs font-medium text-muted-foreground">Confidence</p>
                    <p className="mt-2 text-2xl font-bold text-foreground">{prediction.confidence}%</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-xs font-medium text-muted-foreground">Risk Level</p>
                    <div className="mt-2 flex items-center justify-center gap-1.5">
                      <AlertTriangle className={cn(
                        "h-4 w-4",
                        prediction.riskLevel === "LOW" && "text-success",
                        prediction.riskLevel === "MEDIUM" && "text-warning-foreground",
                        prediction.riskLevel === "HIGH" && "text-destructive"
                      )} />
                      <span className={cn(
                        "font-bold",
                        prediction.riskLevel === "LOW" && "text-success",
                        prediction.riskLevel === "MEDIUM" && "text-warning-foreground",
                        prediction.riskLevel === "HIGH" && "text-destructive"
                      )}>
                        {prediction.riskLevel}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 rounded-lg border border-border bg-muted/30 p-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">{prediction.analysis}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
