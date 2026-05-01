"use client";

import { useState } from "react";
import { Newspaper, TrendingUp, TrendingDown, Minus, Filter, ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { newsData } from "@/lib/data";
import { cn } from "@/lib/utils";

const allNews = [
  ...newsData,
  {
    id: "6",
    title: "Adani Group stocks surge after fresh FPI investment",
    source: "Business Today",
    time: "12 hours ago",
    sentiment: "BULLISH",
    category: "Market",
  },
  {
    id: "7",
    title: "Auto sector faces headwinds amid semiconductor shortage",
    source: "Auto Car India",
    time: "14 hours ago",
    sentiment: "BEARISH",
    category: "Sectoral",
  },
  {
    id: "8",
    title: "IT sector hiring momentum continues despite global slowdown",
    source: "Economic Times",
    time: "16 hours ago",
    sentiment: "NEUTRAL",
    category: "Sectoral",
  },
  {
    id: "9",
    title: "Gold prices hit record high amid geopolitical tensions",
    source: "Mint",
    time: "18 hours ago",
    sentiment: "NEUTRAL",
    category: "Commodities",
  },
  {
    id: "10",
    title: "Reliance Industries announces major green energy investment",
    source: "Moneycontrol",
    time: "20 hours ago",
    sentiment: "BULLISH",
    category: "Market",
  },
];

const categories = ["All", "Market", "Economy", "Earnings", "Commodities", "FII", "Sectoral"];

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredNews = selectedCategory === "All"
    ? allNews
    : allNews.filter((news) => news.category === selectedCategory);

  const bullishCount = allNews.filter((n) => n.sentiment === "BULLISH").length;
  const bearishCount = allNews.filter((n) => n.sentiment === "BEARISH").length;
  const neutralCount = allNews.filter((n) => n.sentiment === "NEUTRAL").length;

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "BULLISH":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "BEARISH":
        return <TrendingDown className="h-4 w-4 text-destructive" />;
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Market News</h1>
        <p className="text-muted-foreground">Stay updated with the latest market news and analysis</p>
      </div>

      {/* Sentiment Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-card">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Bullish News</p>
              <p className="text-2xl font-bold text-success">{bullishCount}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
              <TrendingDown className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Bearish News</p>
              <p className="text-2xl font-bold text-destructive">{bearishCount}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
              <Minus className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Neutral News</p>
              <p className="text-2xl font-bold text-card-foreground">{neutralCount}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Filter */}
      <Card className="bg-card">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* News List */}
      <div className="grid gap-4 lg:grid-cols-2">
        {filteredNews.map((news) => (
          <Card key={news.id} className="bg-card transition-shadow hover:shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "rounded px-2 py-0.5 text-xs font-medium",
                      news.sentiment === "BULLISH" && "bg-success/20 text-success",
                      news.sentiment === "BEARISH" && "bg-destructive/20 text-destructive",
                      news.sentiment === "NEUTRAL" && "bg-secondary text-secondary-foreground"
                    )}>
                      {news.category}
                    </span>
                    <div className="flex items-center gap-1">
                      {getSentimentIcon(news.sentiment)}
                      <span className={cn(
                        "text-xs font-medium",
                        news.sentiment === "BULLISH" && "text-success",
                        news.sentiment === "BEARISH" && "text-destructive",
                        news.sentiment === "NEUTRAL" && "text-muted-foreground"
                      )}>
                        {news.sentiment}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-2 font-medium text-card-foreground">{news.title}</h3>
                  <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-medium">{news.source}</span>
                    <span>-</span>
                    <span>{news.time}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Market Sentiment Overview */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">Market Sentiment Overview</CardTitle>
          <CardDescription>Overall market sentiment based on recent news</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="h-4 flex-1 overflow-hidden rounded-full bg-secondary">
              <div className="flex h-full">
                <div
                  className="bg-success transition-all"
                  style={{ width: `${(bullishCount / allNews.length) * 100}%` }}
                />
                <div
                  className="bg-muted-foreground transition-all"
                  style={{ width: `${(neutralCount / allNews.length) * 100}%` }}
                />
                <div
                  className="bg-destructive transition-all"
                  style={{ width: `${(bearishCount / allNews.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-success" />
              <span className="text-sm text-muted-foreground">
                Bullish ({((bullishCount / allNews.length) * 100).toFixed(0)}%)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Neutral ({((neutralCount / allNews.length) * 100).toFixed(0)}%)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-destructive" />
              <span className="text-sm text-muted-foreground">
                Bearish ({((bearishCount / allNews.length) * 100).toFixed(0)}%)
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
