"use client";

import { useState } from "react";
import { Coins, TrendingUp, TrendingDown, MapPin, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { goldSilverRates } from "@/lib/data";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Mock historical data
const goldHistory = [
  { date: "Jan 10", gold22K: 6150, gold24K: 6710, silver: 76 },
  { date: "Jan 11", gold22K: 6180, gold24K: 6745, silver: 76.5 },
  { date: "Jan 12", gold22K: 6200, gold24K: 6770, silver: 77 },
  { date: "Jan 13", gold22K: 6220, gold24K: 6790, silver: 77.2 },
  { date: "Jan 14", gold22K: 6235, gold24K: 6805, silver: 77.5 },
  { date: "Jan 15", gold22K: 6248, gold24K: 6818, silver: 77.8 },
  { date: "Jan 16", gold22K: 6250, gold24K: 6820, silver: 78 },
];

const cities = [
  { name: "Jaipur", gold22K: 6250, gold24K: 6820, silver: 78 },
  { name: "Delhi", gold22K: 6255, gold24K: 6825, silver: 78.2 },
  { name: "Mumbai", gold22K: 6260, gold24K: 6830, silver: 78.5 },
  { name: "Chennai", gold22K: 6245, gold24K: 6815, silver: 77.8 },
  { name: "Kolkata", gold22K: 6252, gold24K: 6822, silver: 78.1 },
  { name: "Bangalore", gold22K: 6258, gold24K: 6828, silver: 78.3 },
];

export default function GoldSilverPage() {
  const [selectedCity, setSelectedCity] = useState("Jaipur");

  const cityRates = cities.find((c) => c.name === selectedCity) || cities[0];

  const formatPrice = (price: number, unit: string = "/gm") => {
    return `₹${price.toLocaleString("en-IN")}${unit}`;
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Gold & Silver Rates</h1>
          <p className="text-muted-foreground">Live precious metal prices</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          Last Updated: {goldSilverRates.lastUpdated}
        </div>
      </div>

      {/* City Selector */}
      <Card className="bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <MapPin className="h-5 w-5 text-primary" />
            Select City
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {cities.map((city) => (
              <button
                key={city.name}
                onClick={() => setSelectedCity(city.name)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  selectedCity === city.name
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Rate Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {/* Gold 22K */}
        <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500/20">
                <Coins className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="flex items-center gap-1 text-sm text-success">
                <TrendingUp className="h-4 w-4" />
                +0.32%
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">Gold 22K</p>
              <p className="text-3xl font-bold text-yellow-600">
                {formatPrice(cityRates.gold22K)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Per gram in {selectedCity}</p>
            </div>
          </CardContent>
        </Card>

        {/* Gold 24K */}
        <Card className="bg-gradient-to-br from-yellow-500/10 to-amber-500/10 border-yellow-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500/20">
                <Coins className="h-6 w-6 text-yellow-500" />
              </div>
              <div className="flex items-center gap-1 text-sm text-success">
                <TrendingUp className="h-4 w-4" />
                +0.35%
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">Gold 24K</p>
              <p className="text-3xl font-bold text-yellow-500">
                {formatPrice(cityRates.gold24K)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Per gram in {selectedCity}</p>
            </div>
          </CardContent>
        </Card>

        {/* Silver */}
        <Card className="bg-gradient-to-br from-slate-400/10 to-slate-500/10 border-slate-400/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-400/20">
                <Coins className="h-6 w-6 text-slate-500" />
              </div>
              <div className="flex items-center gap-1 text-sm text-success">
                <TrendingUp className="h-4 w-4" />
                +0.26%
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">Silver</p>
              <p className="text-3xl font-bold text-slate-500">
                {formatPrice(cityRates.silver)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Per gram in {selectedCity}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Price Chart */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">7-Day Price Trend</CardTitle>
          <CardDescription>Gold and silver price movement over the last week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={goldHistory}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="date" className="text-xs fill-muted-foreground" />
                <YAxis
                  yAxisId="gold"
                  className="text-xs fill-muted-foreground"
                  tickFormatter={(value) => `₹${value}`}
                />
                <YAxis
                  yAxisId="silver"
                  orientation="right"
                  className="text-xs fill-muted-foreground"
                  tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number, name: string) => [
                    formatPrice(value),
                    name === "gold22K" ? "Gold 22K" : name === "gold24K" ? "Gold 24K" : "Silver",
                  ]}
                />
                <Line
                  yAxisId="gold"
                  type="monotone"
                  dataKey="gold22K"
                  stroke="#eab308"
                  strokeWidth={2}
                  dot={false}
                  name="gold22K"
                />
                <Line
                  yAxisId="gold"
                  type="monotone"
                  dataKey="gold24K"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={false}
                  name="gold24K"
                />
                <Line
                  yAxisId="silver"
                  type="monotone"
                  dataKey="silver"
                  stroke="#64748b"
                  strokeWidth={2}
                  dot={false}
                  name="silver"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="text-sm text-muted-foreground">Gold 22K</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-amber-500" />
              <span className="text-sm text-muted-foreground">Gold 24K</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-slate-500" />
              <span className="text-sm text-muted-foreground">Silver</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* City Comparison */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">City-wise Rates Comparison</CardTitle>
          <CardDescription>Compare gold and silver rates across major cities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left text-sm text-muted-foreground">
                  <th className="pb-3 font-medium">City</th>
                  <th className="pb-3 text-right font-medium">Gold 22K (/gm)</th>
                  <th className="pb-3 text-right font-medium">Gold 24K (/gm)</th>
                  <th className="pb-3 text-right font-medium">Silver (/gm)</th>
                </tr>
              </thead>
              <tbody>
                {cities.map((city) => (
                  <tr
                    key={city.name}
                    className={`border-b border-border/50 ${
                      city.name === selectedCity ? "bg-primary/5" : ""
                    }`}
                  >
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium text-card-foreground">{city.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-right font-medium text-yellow-600">
                      {formatPrice(city.gold22K, "")}
                    </td>
                    <td className="py-3 text-right font-medium text-yellow-500">
                      {formatPrice(city.gold24K, "")}
                    </td>
                    <td className="py-3 text-right font-medium text-slate-500">
                      {formatPrice(city.silver, "")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Info */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">Gold Buying Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">-</span>
                Check hallmark certification (BIS 916 for 22K)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">-</span>
                Compare rates across different jewelers
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">-</span>
                Ask for itemized billing with making charges
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">-</span>
                Consider digital gold for small investments
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">Silver Buying Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">-</span>
                Look for 999 purity for investment-grade silver
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">-</span>
                Store in airtight containers to prevent tarnishing
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">-</span>
                Consider silver ETFs for paper investment
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">-</span>
                Check for GST invoice when purchasing
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
