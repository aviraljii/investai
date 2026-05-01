"use client";

import { useState } from "react";
import {
  Trophy,
  Medal,
  TrendingUp,
  TrendingDown,
  Crown,
  Users,
  Target,
  Award,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const leaderboardData = [
  {
    rank: 1,
    name: "Rahul Sharma",
    avatar: "RS",
    returns: 156.8,
    portfolio: 2568000,
    trades: 245,
    winRate: 78,
  },
  {
    rank: 2,
    name: "Priya Patel",
    avatar: "PP",
    returns: 142.3,
    portfolio: 2423000,
    trades: 189,
    winRate: 75,
  },
  {
    rank: 3,
    name: "Amit Kumar",
    avatar: "AK",
    returns: 128.5,
    portfolio: 2285000,
    trades: 312,
    winRate: 71,
  },
  {
    rank: 4,
    name: "Sneha Gupta",
    avatar: "SG",
    returns: 115.2,
    portfolio: 2152000,
    trades: 156,
    winRate: 69,
  },
  {
    rank: 5,
    name: "Vikram Singh",
    avatar: "VS",
    returns: 98.7,
    portfolio: 1987000,
    trades: 278,
    winRate: 66,
  },
  {
    rank: 6,
    name: "Neha Reddy",
    avatar: "NR",
    returns: 87.4,
    portfolio: 1874000,
    trades: 198,
    winRate: 64,
  },
  {
    rank: 7,
    name: "Arjun Mehta",
    avatar: "AM",
    returns: 76.9,
    portfolio: 1769000,
    trades: 234,
    winRate: 62,
  },
  {
    rank: 8,
    name: "Kavita Joshi",
    avatar: "KJ",
    returns: 65.3,
    portfolio: 1653000,
    trades: 167,
    winRate: 60,
  },
  {
    rank: 9,
    name: "Rajesh Nair",
    avatar: "RN",
    returns: 54.8,
    portfolio: 1548000,
    trades: 145,
    winRate: 58,
  },
  {
    rank: 10,
    name: "Anita Sharma",
    avatar: "AS",
    returns: 45.2,
    portfolio: 1452000,
    trades: 189,
    winRate: 55,
  },
];

const userRank = {
  rank: 156,
  name: "You",
  avatar: "YO",
  returns: 24.5,
  portfolio: 1245678,
  trades: 45,
  winRate: 62,
};

export default function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly" | "allTime">("monthly");

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return (
          <span className="w-6 h-6 flex items-center justify-center text-muted-foreground font-semibold">
            {rank}
          </span>
        );
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-500/10 to-yellow-500/5 border-yellow-500/30";
      case 2:
        return "bg-gradient-to-r from-gray-400/10 to-gray-400/5 border-gray-400/30";
      case 3:
        return "bg-gradient-to-r from-amber-600/10 to-amber-600/5 border-amber-600/30";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Leaderboard</h1>
        <p className="text-muted-foreground">
          See how you rank among other paper traders
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Your Rank</p>
              <p className="text-2xl font-bold text-foreground">#{userRank.rank}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Your Returns</p>
              <p className="text-2xl font-bold text-green-600">
                +{userRank.returns}%
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Traders</p>
              <p className="text-2xl font-bold text-foreground">12,456</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Your Win Rate</p>
              <p className="text-2xl font-bold text-foreground">
                {userRank.winRate}%
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leaderboard */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Top Performers</CardTitle>
            <Tabs
              value={timeframe}
              onValueChange={(v) => setTimeframe(v as typeof timeframe)}
            >
              <TabsList>
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
                <TabsTrigger value="allTime">All Time</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          {/* Top 3 Podium */}
          <div className="flex items-end justify-center gap-4 mb-8 py-8">
            {/* 2nd Place */}
            <div className="flex flex-col items-center">
              <Avatar className="w-16 h-16 border-4 border-gray-400">
                <AvatarFallback className="bg-gray-400/20 text-gray-600 text-lg">
                  {leaderboardData[1].avatar}
                </AvatarFallback>
              </Avatar>
              <div className="mt-2 text-center">
                <p className="font-semibold text-foreground">
                  {leaderboardData[1].name}
                </p>
                <p className="text-sm text-green-600">
                  +{leaderboardData[1].returns}%
                </p>
              </div>
              <div className="mt-2 w-20 h-24 bg-gray-400/20 rounded-t-lg flex items-center justify-center">
                <Medal className="w-8 h-8 text-gray-400" />
              </div>
            </div>

            {/* 1st Place */}
            <div className="flex flex-col items-center">
              <Avatar className="w-20 h-20 border-4 border-yellow-500">
                <AvatarFallback className="bg-yellow-500/20 text-yellow-600 text-xl">
                  {leaderboardData[0].avatar}
                </AvatarFallback>
              </Avatar>
              <div className="mt-2 text-center">
                <p className="font-semibold text-foreground">
                  {leaderboardData[0].name}
                </p>
                <p className="text-sm text-green-600">
                  +{leaderboardData[0].returns}%
                </p>
              </div>
              <div className="mt-2 w-24 h-32 bg-yellow-500/20 rounded-t-lg flex items-center justify-center">
                <Crown className="w-10 h-10 text-yellow-500" />
              </div>
            </div>

            {/* 3rd Place */}
            <div className="flex flex-col items-center">
              <Avatar className="w-16 h-16 border-4 border-amber-600">
                <AvatarFallback className="bg-amber-600/20 text-amber-700 text-lg">
                  {leaderboardData[2].avatar}
                </AvatarFallback>
              </Avatar>
              <div className="mt-2 text-center">
                <p className="font-semibold text-foreground">
                  {leaderboardData[2].name}
                </p>
                <p className="text-sm text-green-600">
                  +{leaderboardData[2].returns}%
                </p>
              </div>
              <div className="mt-2 w-20 h-20 bg-amber-600/20 rounded-t-lg flex items-center justify-center">
                <Medal className="w-8 h-8 text-amber-600" />
              </div>
            </div>
          </div>

          {/* Full List */}
          <div className="space-y-2">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 px-4 py-2 text-sm text-muted-foreground font-medium">
              <div className="col-span-1">Rank</div>
              <div className="col-span-4">Trader</div>
              <div className="col-span-2 text-right">Returns</div>
              <div className="col-span-2 text-right hidden sm:block">
                Portfolio
              </div>
              <div className="col-span-1 text-right hidden md:block">Trades</div>
              <div className="col-span-2 text-right">Win Rate</div>
            </div>

            {/* Rows */}
            {leaderboardData.map((trader) => (
              <div
                key={trader.rank}
                className={`grid grid-cols-12 gap-4 px-4 py-3 rounded-lg border items-center ${getRankBg(
                  trader.rank
                )}`}
              >
                <div className="col-span-1">{getRankIcon(trader.rank)}</div>
                <div className="col-span-4 flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs">
                      {trader.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-foreground">
                    {trader.name}
                  </span>
                </div>
                <div className="col-span-2 text-right">
                  <span className="text-green-600 font-semibold">
                    +{trader.returns}%
                  </span>
                </div>
                <div className="col-span-2 text-right hidden sm:block text-foreground">
                  ₹{(trader.portfolio / 100000).toFixed(1)}L
                </div>
                <div className="col-span-1 text-right hidden md:block text-muted-foreground">
                  {trader.trades}
                </div>
                <div className="col-span-2 text-right">
                  <span className="px-2 py-1 rounded-full bg-green-500/10 text-green-600 text-sm">
                    {trader.winRate}%
                  </span>
                </div>
              </div>
            ))}

            {/* User's Rank */}
            <div className="border-t border-dashed border-primary/30 my-4" />
            <div className="grid grid-cols-12 gap-4 px-4 py-3 rounded-lg border border-primary bg-primary/5 items-center">
              <div className="col-span-1">
                <span className="w-6 h-6 flex items-center justify-center text-primary font-semibold">
                  {userRank.rank}
                </span>
              </div>
              <div className="col-span-4 flex items-center gap-3">
                <Avatar className="w-8 h-8 border-2 border-primary">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    {userRank.avatar}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium text-foreground">
                  {userRank.name}
                </span>
              </div>
              <div className="col-span-2 text-right">
                <span className="text-green-600 font-semibold">
                  +{userRank.returns}%
                </span>
              </div>
              <div className="col-span-2 text-right hidden sm:block text-foreground">
                ₹{(userRank.portfolio / 100000).toFixed(1)}L
              </div>
              <div className="col-span-1 text-right hidden md:block text-muted-foreground">
                {userRank.trades}
              </div>
              <div className="col-span-2 text-right">
                <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-sm">
                  {userRank.winRate}%
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle>Your Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                icon: TrendingUp,
                title: "First Profit",
                description: "Made your first profitable trade",
                unlocked: true,
              },
              {
                icon: Target,
                title: "Sharpshooter",
                description: "Achieved 60%+ win rate",
                unlocked: true,
              },
              {
                icon: Award,
                title: "Top 500",
                description: "Reached top 500 on leaderboard",
                unlocked: true,
              },
              {
                icon: Trophy,
                title: "Top 100",
                description: "Reach top 100 on leaderboard",
                unlocked: false,
              },
            ].map((achievement, index) => (
              <Card
                key={index}
                className={`${
                  achievement.unlocked
                    ? "border-primary/30 bg-primary/5"
                    : "opacity-50"
                }`}
              >
                <CardContent className="p-4 text-center">
                  <div
                    className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                      achievement.unlocked
                        ? "bg-primary/10"
                        : "bg-muted"
                    }`}
                  >
                    <achievement.icon
                      className={`w-6 h-6 ${
                        achievement.unlocked
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  <p className="font-semibold text-foreground text-sm">
                    {achievement.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
