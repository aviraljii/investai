"use client";

import { Wallet, TrendingUp, TrendingDown, Banknote, PiggyBank, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";
import { topGainers, topLosers, portfolioGrowthData, allocationData, newsData, getAIPrediction } from "@/lib/data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function DashboardPage() {
  const { holdings, balance, investedAmount, transactions, user } = useAppStore();

  const totalCurrentValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  const totalProfitLoss = holdings.reduce((sum, h) => sum + h.profitLoss, 0);
  const profitLossPercent = investedAmount > 0 ? (totalProfitLoss / investedAmount) * 100 : 0;

  const recentTransactions = transactions.slice(0, 5);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, {user?.name?.split(" ")[0] || "Trader"}!
          </h1>
          <p className="text-muted-foreground">Here&apos;s your portfolio overview for today.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href="/trading">Quick Trade</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/stocks">Explore Stocks</Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="flex items-stretch">
              <div className="flex w-14 shrink-0 items-center justify-center bg-primary/10">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 p-4">
                <p className="text-xs font-medium text-muted-foreground">Portfolio Value</p>
                <p className="mt-1 text-xl font-bold text-foreground">{formatCurrency(totalCurrentValue)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="flex items-stretch">
              <div className={cn(
                "flex w-14 shrink-0 items-center justify-center",
                totalProfitLoss >= 0 ? "bg-success/10" : "bg-destructive/10"
              )}>
                {totalProfitLoss >= 0 ? (
                  <TrendingUp className="h-6 w-6 text-success" />
                ) : (
                  <TrendingDown className="h-6 w-6 text-destructive" />
                )}
              </div>
              <div className="flex-1 p-4">
                <p className="text-xs font-medium text-muted-foreground">Today&apos;s P/L</p>
                <p className={cn(
                  "mt-1 text-xl font-bold",
                  totalProfitLoss >= 0 ? "text-success" : "text-destructive"
                )}>
                  {totalProfitLoss >= 0 ? "+" : ""}{formatCurrency(totalProfitLoss)}
                  <span className="ml-1 text-xs font-medium">
                    ({profitLossPercent >= 0 ? "+" : ""}{profitLossPercent.toFixed(2)}%)
                  </span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="flex items-stretch">
              <div className="flex w-14 shrink-0 items-center justify-center bg-accent">
                <Banknote className="h-6 w-6 text-accent-foreground" />
              </div>
              <div className="flex-1 p-4">
                <p className="text-xs font-medium text-muted-foreground">Available Cash</p>
                <p className="mt-1 text-xl font-bold text-foreground">{formatCurrency(balance)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="flex items-stretch">
              <div className="flex w-14 shrink-0 items-center justify-center bg-secondary">
                <PiggyBank className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div className="flex-1 p-4">
                <p className="text-xs font-medium text-muted-foreground">Total Invested</p>
                <p className="mt-1 text-xl font-bold text-foreground">{formatCurrency(investedAmount)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 xl:grid-cols-5">
        {/* Portfolio Growth Chart */}
        <Card className="xl:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Portfolio Growth</CardTitle>
            <CardDescription>Your portfolio performance over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={portfolioGrowthData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                  <XAxis 
                    dataKey="month" 
                    className="text-xs" 
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} 
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis 
                    className="text-xs" 
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} 
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                    labelStyle={{ color: "hsl(var(--foreground))", fontWeight: 600 }}
                    formatter={(value: number) => [formatCurrency(value), "Value"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 6, fill: "hsl(var(--primary))", stroke: "white", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Allocation Pie Chart */}
        <Card className="xl:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Allocation</CardTitle>
            <CardDescription>Portfolio distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="45%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [`${value}%`, "Share"]}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36}
                    formatter={(value) => <span className="text-xs text-foreground">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gainers and Losers */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Top Gainers */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/10">
                <ArrowUpRight className="h-4 w-4 text-success" />
              </div>
              <CardTitle className="text-base">Top Gainers</CardTitle>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/stocks">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-col gap-2">
              {topGainers.slice(0, 4).map((stock) => (
                <div key={stock.symbol} className="flex items-center justify-between rounded-lg bg-muted/50 p-3 transition-colors hover:bg-muted">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-foreground">{stock.symbol}</p>
                    <p className="truncate text-xs text-muted-foreground">{stock.name}</p>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="font-medium text-foreground">{formatCurrency(stock.price)}</p>
                    <Badge variant="outline" className="border-0 bg-success/10 text-success">
                      +{stock.changePercent.toFixed(2)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Losers */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
                <ArrowDownRight className="h-4 w-4 text-destructive" />
              </div>
              <CardTitle className="text-base">Top Losers</CardTitle>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/stocks">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-col gap-2">
              {topLosers.slice(0, 4).map((stock) => (
                <div key={stock.symbol} className="flex items-center justify-between rounded-lg bg-muted/50 p-3 transition-colors hover:bg-muted">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-foreground">{stock.symbol}</p>
                    <p className="truncate text-xs text-muted-foreground">{stock.name}</p>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="font-medium text-foreground">{formatCurrency(stock.price)}</p>
                    <Badge variant="outline" className="border-0 bg-destructive/10 text-destructive">
                      {stock.changePercent.toFixed(2)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Holdings and Recent Trades */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* User Holdings */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-base">Your Holdings</CardTitle>
              <CardDescription>Current positions in your portfolio</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/portfolio">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 text-xs font-semibold text-muted-foreground">Stock</th>
                    <th className="pb-3 text-xs font-semibold text-muted-foreground">Qty</th>
                    <th className="pb-3 text-xs font-semibold text-muted-foreground">Avg</th>
                    <th className="pb-3 text-xs font-semibold text-muted-foreground">LTP</th>
                    <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">P/L</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.slice(0, 5).map((holding) => (
                    <tr key={holding.symbol} className="border-b border-border/50 last:border-0">
                      <td className="py-3">
                        <p className="font-medium text-foreground">{holding.symbol}</p>
                        <p className="truncate text-xs text-muted-foreground">{holding.name}</p>
                      </td>
                      <td className="py-3 text-sm text-foreground">{holding.quantity}</td>
                      <td className="py-3 text-sm text-foreground">{formatCurrency(holding.avgPrice)}</td>
                      <td className="py-3 text-sm text-foreground">{formatCurrency(holding.currentPrice)}</td>
                      <td className="py-3 text-right">
                        <span className={cn(
                          "font-semibold",
                          holding.profitLoss >= 0 ? "text-success" : "text-destructive"
                        )}>
                          {holding.profitLoss >= 0 ? "+" : ""}{formatCurrency(holding.profitLoss)}
                        </span>
                        <p className={cn(
                          "text-xs",
                          holding.profitLossPercent >= 0 ? "text-success" : "text-destructive"
                        )}>
                          ({holding.profitLossPercent >= 0 ? "+" : ""}{holding.profitLossPercent.toFixed(2)}%)
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Trades */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base">Recent Trades</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/transactions">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-col gap-2">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                  <div className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    tx.type === "BUY" ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                  )}>
                    {tx.type === "BUY" ? "B" : "S"}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-foreground">{tx.symbol}</p>
                    <p className="text-xs text-muted-foreground">{tx.quantity} @ {formatCurrency(tx.price)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">{formatCurrency(tx.total)}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(tx.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights and News */}
      <div className="grid gap-6 xl:grid-cols-2">
        {/* AI Insights */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
                <span className="text-sm font-bold text-primary">AI</span>
              </div>
              <div>
                <CardTitle className="text-base">AI Insights</CardTitle>
                <CardDescription>Smart recommendations for your holdings</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-col gap-3">
              {holdings.slice(0, 3).map((holding) => {
                const prediction = getAIPrediction(holding.symbol);
                return (
                  <div key={holding.symbol} className="rounded-lg border border-border p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground">{holding.symbol}</p>
                        <p className="truncate text-xs text-muted-foreground">{holding.name}</p>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        <Badge className={cn(
                          "text-[10px] font-bold",
                          prediction.recommendation === "BUY" && "bg-success text-success-foreground",
                          prediction.recommendation === "SELL" && "bg-destructive text-destructive-foreground",
                          prediction.recommendation === "HOLD" && "bg-warning text-warning-foreground"
                        )}>
                          {prediction.recommendation}
                        </Badge>
                        <Badge variant="outline" className={cn(
                          "text-[10px]",
                          prediction.riskLevel === "LOW" && "border-success/30 text-success",
                          prediction.riskLevel === "MEDIUM" && "border-warning/30 text-warning-foreground",
                          prediction.riskLevel === "HIGH" && "border-destructive/30 text-destructive"
                        )}>
                          {prediction.riskLevel}
                        </Badge>
                      </div>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{prediction.analysis}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${prediction.confidence}%` }}
                        />
                      </div>
                      <span className="shrink-0 text-[10px] font-medium text-muted-foreground">
                        {prediction.confidence}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Market News */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-base">Market News</CardTitle>
              <CardDescription>Latest updates and analysis</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/news">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-col gap-2">
              {newsData.slice(0, 4).map((news) => (
                <div key={news.id} className="rounded-lg bg-muted/50 p-3 transition-colors hover:bg-muted">
                  <div className="flex items-start justify-between gap-2">
                    <p className="line-clamp-2 flex-1 text-sm font-medium text-foreground">{news.title}</p>
                    <Badge variant="outline" className={cn(
                      "shrink-0 text-[10px]",
                      news.sentiment === "BULLISH" && "border-success/30 bg-success/10 text-success",
                      news.sentiment === "BEARISH" && "border-destructive/30 bg-destructive/10 text-destructive",
                      news.sentiment === "NEUTRAL" && "border-border bg-muted text-muted-foreground"
                    )}>
                      {news.sentiment}
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span className="font-medium">{news.source}</span>
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                    <span>{news.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
