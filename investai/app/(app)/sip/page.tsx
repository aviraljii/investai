"use client";

import { useState, useMemo } from "react";
import { Calculator, TrendingUp, PiggyBank, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

export default function SIPPage() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [years, setYears] = useState(10);
  const [expectedReturn, setExpectedReturn] = useState(12);

  const calculation = useMemo(() => {
    const monthlyRate = expectedReturn / 12 / 100;
    const months = years * 12;
    const totalInvested = monthlyInvestment * months;

    // FV = P * [(1 + r)^n - 1] / r * (1 + r)
    const futureValue =
      monthlyInvestment *
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate);

    const totalReturns = futureValue - totalInvested;

    return {
      totalInvested,
      totalReturns,
      maturityValue: futureValue,
    };
  }, [monthlyInvestment, years, expectedReturn]);

  const chartData = useMemo(() => {
    const data = [];
    const monthlyRate = expectedReturn / 12 / 100;

    for (let year = 0; year <= years; year++) {
      const months = year * 12;
      const invested = monthlyInvestment * months;
      const value =
        months === 0
          ? 0
          : monthlyInvestment *
            ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
            (1 + monthlyRate);

      data.push({
        year: `Year ${year}`,
        invested,
        value: Math.round(value),
      });
    }

    return data;
  }, [monthlyInvestment, years, expectedReturn]);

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

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">SIP Calculator</h1>
        <p className="text-muted-foreground">Plan your systematic investment and see projected returns</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calculator Inputs */}
        <div className="lg:col-span-1">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <Calculator className="h-5 w-5 text-primary" />
                SIP Parameters
              </CardTitle>
              <CardDescription>Adjust your investment parameters</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              {/* Monthly Investment */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">Monthly Investment</label>
                  <div className="flex items-center gap-1 rounded bg-secondary px-2 py-1">
                    <span className="text-xs text-muted-foreground">₹</span>
                    <Input
                      type="number"
                      value={monthlyInvestment}
                      onChange={(e) => setMonthlyInvestment(Number(e.target.value) || 0)}
                      className="h-6 w-20 border-0 bg-transparent p-0 text-right text-sm font-medium"
                    />
                  </div>
                </div>
                <Slider
                  value={[monthlyInvestment]}
                  onValueChange={([value]) => setMonthlyInvestment(value)}
                  min={500}
                  max={100000}
                  step={500}
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>₹500</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              {/* Investment Period */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">Investment Period</label>
                  <span className="rounded bg-secondary px-2 py-1 text-sm font-medium text-card-foreground">
                    {years} Years
                  </span>
                </div>
                <Slider
                  value={[years]}
                  onValueChange={([value]) => setYears(value)}
                  min={1}
                  max={30}
                  step={1}
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>1 Year</span>
                  <span>30 Years</span>
                </div>
              </div>

              {/* Expected Return */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-medium text-card-foreground">Expected Return (p.a.)</label>
                  <span className="rounded bg-secondary px-2 py-1 text-sm font-medium text-card-foreground">
                    {expectedReturn}%
                  </span>
                </div>
                <Slider
                  value={[expectedReturn]}
                  onValueChange={([value]) => setExpectedReturn(value)}
                  min={1}
                  max={30}
                  step={0.5}
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>1%</span>
                  <span>30%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="lg:col-span-2">
          <div className="flex flex-col gap-6">
            {/* Result Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="bg-card">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                    <PiggyBank className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Invested Amount</p>
                    <p className="text-xl font-bold text-card-foreground">
                      {formatCurrency(calculation.totalInvested)}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                    <TrendingUp className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Est. Returns</p>
                    <p className="text-xl font-bold text-success">
                      {formatCurrency(calculation.totalReturns)}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/20">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Maturity Value</p>
                    <p className="text-xl font-bold">
                      {formatCurrency(calculation.maturityValue)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Growth Chart */}
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Wealth Growth Projection</CardTitle>
                <CardDescription>Your investment growth over {years} years</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                      <XAxis dataKey="year" className="text-xs fill-muted-foreground" />
                      <YAxis
                        className="text-xs fill-muted-foreground"
                        tickFormatter={(value) => formatCurrency(value)}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                        formatter={(value: number, name: string) => [
                          formatCurrency(value),
                          name === "invested" ? "Invested" : "Total Value",
                        ]}
                      />
                      <Area
                        type="monotone"
                        dataKey="invested"
                        stackId="1"
                        stroke="hsl(var(--muted-foreground))"
                        fill="hsl(var(--secondary))"
                        name="invested"
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary))"
                        fillOpacity={0.3}
                        name="value"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Summary */}
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Investment Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">Monthly SIP</p>
                    <p className="text-lg font-bold text-card-foreground">
                      {formatCurrency(monthlyInvestment)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">Total Months</p>
                    <p className="text-lg font-bold text-card-foreground">{years * 12} months</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">Wealth Gain</p>
                    <p className="text-lg font-bold text-success">
                      {((calculation.totalReturns / calculation.totalInvested) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">CAGR</p>
                    <p className="text-lg font-bold text-card-foreground">{expectedReturn}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
