"use client";

import { useState } from "react";
import { Search, Star, TrendingUp, AlertTriangle, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mutualFunds } from "@/lib/data";
import { cn } from "@/lib/utils";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

export default function MutualFundsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedFund, setSelectedFund] = useState(mutualFunds[0]);

  const filteredFunds = mutualFunds.filter((fund) => {
    const matchesSearch =
      fund.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fund.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || fund.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(mutualFunds.map((f) => f.category))];

  const returnsData = [
    { period: "1 Year", return: selectedFund.return1Y },
    { period: "3 Years", return: selectedFund.return3Y },
    { period: "5 Years", return: selectedFund.return5Y },
  ];

  const riskData = [
    { subject: "Returns", A: selectedFund.return1Y, fullMark: 35 },
    { subject: "Consistency", A: selectedFund.return3Y * 0.8, fullMark: 35 },
    { subject: "Risk Adj.", A: 30 - (selectedFund.risk === "Very High" ? 5 : selectedFund.risk === "High" ? 10 : selectedFund.risk === "Moderate" ? 15 : 20), fullMark: 35 },
    { subject: "Liquidity", A: 25, fullMark: 35 },
    { subject: "AUM Size", A: 20, fullMark: 35 },
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "h-4 w-4",
              star <= rating
                ? "fill-warning text-warning"
                : "fill-muted text-muted"
            )}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mutual Funds</h1>
          <p className="text-muted-foreground">Explore and compare mutual funds</p>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search funds..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-36">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Fund List */}
        <div className="lg:col-span-1">
          <Card className="bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-card-foreground">All Funds</CardTitle>
              <CardDescription>{filteredFunds.length} funds found</CardDescription>
            </CardHeader>
            <CardContent className="max-h-[600px] overflow-y-auto">
              <div className="flex flex-col gap-2">
                {filteredFunds.map((fund) => (
                  <button
                    key={fund.id}
                    onClick={() => setSelectedFund(fund)}
                    className={cn(
                      "flex flex-col gap-1 rounded-lg p-3 text-left transition-colors",
                      selectedFund.id === fund.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary/50 hover:bg-secondary"
                    )}
                  >
                    <p className="font-medium">{fund.name}</p>
                    <div className="flex items-center justify-between">
                      <span className={cn(
                        "text-xs",
                        selectedFund.id === fund.id
                          ? "text-primary-foreground/70"
                          : "text-muted-foreground"
                      )}>
                        {fund.category}
                      </span>
                      <span className={cn(
                        "text-sm font-medium",
                        selectedFund.id === fund.id
                          ? "text-primary-foreground"
                          : "text-success"
                      )}>
                        {fund.return1Y}%
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Fund Details */}
        <div className="lg:col-span-2">
          <div className="flex flex-col gap-6">
            {/* Fund Info */}
            <Card className="bg-card">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-card-foreground">{selectedFund.name}</CardTitle>
                    <CardDescription>{selectedFund.category}</CardDescription>
                  </div>
                  {renderStars(selectedFund.rating)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-4">
                  <div className="rounded-lg bg-secondary/50 p-4 text-center">
                    <p className="text-sm text-muted-foreground">NAV</p>
                    <p className="text-lg font-bold text-card-foreground">₹{selectedFund.nav}</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4 text-center">
                    <p className="text-sm text-muted-foreground">AUM</p>
                    <p className="text-lg font-bold text-card-foreground">{selectedFund.aum}</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4 text-center">
                    <p className="text-sm text-muted-foreground">1Y Return</p>
                    <p className="text-lg font-bold text-success">{selectedFund.return1Y}%</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4 text-center">
                    <p className="text-sm text-muted-foreground">Risk</p>
                    <p className={cn(
                      "text-lg font-bold",
                      selectedFund.risk === "Low" && "text-success",
                      selectedFund.risk === "Moderate" && "text-warning-foreground",
                      selectedFund.risk === "High" && "text-destructive",
                      selectedFund.risk === "Very High" && "text-destructive"
                    )}>
                      {selectedFund.risk}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Returns Chart */}
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-card-foreground">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Returns Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={returnsData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                        <XAxis dataKey="period" className="text-xs fill-muted-foreground" />
                        <YAxis className="text-xs fill-muted-foreground" tickFormatter={(v) => `${v}%`} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                          formatter={(value: number) => [`${value}%`, "Return"]}
                        />
                        <Bar
                          dataKey="return"
                          fill="hsl(var(--primary))"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Analysis */}
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-card-foreground">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    Risk Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={riskData}>
                        <PolarGrid className="stroke-border" />
                        <PolarAngleAxis dataKey="subject" className="text-xs fill-muted-foreground" />
                        <PolarRadiusAxis className="text-xs fill-muted-foreground" />
                        <Radar
                          name="Fund"
                          dataKey="A"
                          stroke="hsl(var(--primary))"
                          fill="hsl(var(--primary))"
                          fillOpacity={0.3}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Comparison Table */}
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Returns Comparison</CardTitle>
                <CardDescription>Compare returns across different time periods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border text-left text-sm text-muted-foreground">
                        <th className="pb-3 font-medium">Fund Name</th>
                        <th className="pb-3 text-right font-medium">1Y</th>
                        <th className="pb-3 text-right font-medium">3Y</th>
                        <th className="pb-3 text-right font-medium">5Y</th>
                        <th className="pb-3 text-right font-medium">Risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mutualFunds.slice(0, 5).map((fund) => (
                        <tr key={fund.id} className="border-b border-border/50">
                          <td className="py-3">
                            <p className="font-medium text-card-foreground">{fund.name}</p>
                            <p className="text-xs text-muted-foreground">{fund.category}</p>
                          </td>
                          <td className="py-3 text-right font-medium text-success">{fund.return1Y}%</td>
                          <td className="py-3 text-right font-medium text-success">{fund.return3Y}%</td>
                          <td className="py-3 text-right font-medium text-success">{fund.return5Y}%</td>
                          <td className="py-3 text-right">
                            <span className={cn(
                              "rounded px-2 py-1 text-xs font-medium",
                              fund.risk === "Low" && "bg-success/20 text-success",
                              fund.risk === "Moderate" && "bg-warning/20 text-warning-foreground",
                              fund.risk === "High" && "bg-destructive/20 text-destructive",
                              fund.risk === "Very High" && "bg-destructive/20 text-destructive"
                            )}>
                              {fund.risk}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
