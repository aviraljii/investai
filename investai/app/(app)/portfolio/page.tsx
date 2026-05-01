"use client";

import { Briefcase, TrendingUp, TrendingDown, PieChart as PieChartIcon, Wallet, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export default function PortfolioPage() {
  const { holdings, balance, investedAmount } = useAppStore();

  const totalCurrentValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  const totalProfitLoss = holdings.reduce((sum, h) => sum + h.profitLoss, 0);
  const profitLossPercent = investedAmount > 0 ? (totalProfitLoss / investedAmount) * 100 : 0;
  const totalValue = balance + totalCurrentValue;

  const allocationData = holdings.map((h, i) => ({
    name: h.symbol,
    value: h.currentValue,
    color: COLORS[i % COLORS.length],
  }));

  const performanceData = holdings.map((h) => ({
    name: h.symbol,
    invested: h.investedValue,
    current: h.currentValue,
    pl: h.profitLoss,
  }));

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
          <h1 className="text-2xl font-bold text-foreground">Portfolio</h1>
          <p className="text-muted-foreground">Track your investment portfolio performance</p>
        </div>
        <Button asChild>
          <Link href="/trading">Add Investment</Link>
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="overflow-hidden border-0 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium opacity-90">Total Portfolio</p>
                <p className="text-2xl font-bold">{formatCurrency(totalValue)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="flex items-stretch">
              <div className="flex w-14 shrink-0 items-center justify-center bg-secondary">
                <Wallet className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div className="flex-1 p-4">
                <p className="text-xs font-medium text-muted-foreground">Invested Value</p>
                <p className="mt-1 text-xl font-bold text-foreground">{formatCurrency(investedAmount)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="flex items-stretch">
              <div className="flex w-14 shrink-0 items-center justify-center bg-accent">
                <BarChart3 className="h-5 w-5 text-accent-foreground" />
              </div>
              <div className="flex-1 p-4">
                <p className="text-xs font-medium text-muted-foreground">Current Value</p>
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
                  <TrendingUp className="h-5 w-5 text-success" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-destructive" />
                )}
              </div>
              <div className="flex-1 p-4">
                <p className="text-xs font-medium text-muted-foreground">Total P/L</p>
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
      </div>

      {/* Charts */}
      <div className="grid gap-6 xl:grid-cols-2">
        {/* Allocation Pie Chart */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <PieChartIcon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <CardTitle className="text-base">Portfolio Allocation</CardTitle>
                <CardDescription>Distribution of your investments</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {holdings.length === 0 ? (
              <div className="flex h-[280px] items-center justify-center">
                <p className="text-muted-foreground">No holdings to display</p>
              </div>
            ) : (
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
                      formatter={(value: number) => [formatCurrency(value), "Value"]}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      formatter={(value) => <span className="text-xs text-foreground">{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Performance Bar Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Stock-wise Performance</CardTitle>
            <CardDescription>Invested vs current value comparison</CardDescription>
          </CardHeader>
          <CardContent>
            {holdings.length === 0 ? (
              <div className="flex h-[280px] items-center justify-center">
                <p className="text-muted-foreground">No holdings to display</p>
              </div>
            ) : (
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                      axisLine={{ stroke: "hsl(var(--border))" }}
                    />
                    <YAxis
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                      tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                      axisLine={{ stroke: "hsl(var(--border))" }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number, name: string) => [
                        formatCurrency(value),
                        name === "invested" ? "Invested" : "Current",
                      ]}
                    />
                    <Bar dataKey="invested" fill="hsl(var(--muted-foreground))" name="invested" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="current" fill="hsl(var(--primary))" name="current" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Holdings Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Holdings Details</CardTitle>
          <CardDescription>Complete breakdown of your stock holdings</CardDescription>
        </CardHeader>
        <CardContent>
          {holdings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Briefcase className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">No Holdings</h3>
              <p className="mt-1 text-sm text-muted-foreground">Start trading to build your portfolio</p>
              <Button asChild className="mt-4">
                <Link href="/trading">Start Trading</Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 text-xs font-semibold text-muted-foreground">Stock</th>
                    <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">Qty</th>
                    <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">Avg Price</th>
                    <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">LTP</th>
                    <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">Invested</th>
                    <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">Current</th>
                    <th className="pb-3 text-right text-xs font-semibold text-muted-foreground">P/L</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((h) => (
                    <tr key={h.symbol} className="border-b border-border/50 last:border-0">
                      <td className="py-3">
                        <p className="font-semibold text-foreground">{h.symbol}</p>
                        <p className="truncate text-xs text-muted-foreground">{h.name}</p>
                      </td>
                      <td className="py-3 text-right text-sm text-foreground">{h.quantity}</td>
                      <td className="py-3 text-right text-sm text-foreground">{formatCurrency(h.avgPrice)}</td>
                      <td className="py-3 text-right text-sm text-foreground">{formatCurrency(h.currentPrice)}</td>
                      <td className="py-3 text-right text-sm text-foreground">{formatCurrency(h.investedValue)}</td>
                      <td className="py-3 text-right text-sm text-foreground">{formatCurrency(h.currentValue)}</td>
                      <td className="py-3 text-right">
                        <span className={cn(
                          "font-semibold",
                          h.profitLoss >= 0 ? "text-success" : "text-destructive"
                        )}>
                          {h.profitLoss >= 0 ? "+" : ""}{formatCurrency(h.profitLoss)}
                        </span>
                        <Badge
                          variant="outline"
                          className={cn(
                            "ml-2 border-0 text-[10px] font-semibold",
                            h.profitLossPercent >= 0
                              ? "bg-success/20 text-success"
                              : "bg-destructive/20 text-destructive"
                          )}
                        >
                          {h.profitLossPercent >= 0 ? "+" : ""}{h.profitLossPercent.toFixed(2)}%
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-border">
                    <td className="pt-4 font-bold text-foreground">Total</td>
                    <td className="pt-4 text-right font-bold text-foreground">{holdings.reduce((sum, h) => sum + h.quantity, 0)}</td>
                    <td className="pt-4 text-right text-muted-foreground">-</td>
                    <td className="pt-4 text-right text-muted-foreground">-</td>
                    <td className="pt-4 text-right font-bold text-foreground">{formatCurrency(investedAmount)}</td>
                    <td className="pt-4 text-right font-bold text-foreground">{formatCurrency(totalCurrentValue)}</td>
                    <td className="pt-4 text-right">
                      <span className={cn(
                        "font-bold",
                        totalProfitLoss >= 0 ? "text-success" : "text-destructive"
                      )}>
                        {totalProfitLoss >= 0 ? "+" : ""}{formatCurrency(totalProfitLoss)}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "ml-2 border-0 text-[10px] font-bold",
                          profitLossPercent >= 0
                            ? "bg-success/20 text-success"
                            : "bg-destructive/20 text-destructive"
                        )}
                      >
                        {profitLossPercent >= 0 ? "+" : ""}{profitLossPercent.toFixed(2)}%
                      </Badge>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
