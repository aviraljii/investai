"use client";

import { useState } from "react";
import {
  BookOpen,
  Play,
  Clock,
  Award,
  ChevronRight,
  CheckCircle2,
  Lock,
  TrendingUp,
  BarChart3,
  PieChart,
  Wallet,
  Globe,
  Coins,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const courses = [
  {
    id: 1,
    title: "Stock Market Basics",
    description: "Learn the fundamentals of stock market investing",
    icon: TrendingUp,
    lessons: 12,
    duration: "2h 30m",
    progress: 75,
    level: "Beginner",
  },
  {
    id: 2,
    title: "Technical Analysis",
    description: "Master chart patterns and technical indicators",
    icon: BarChart3,
    lessons: 15,
    duration: "3h 45m",
    progress: 40,
    level: "Intermediate",
  },
  {
    id: 3,
    title: "Fundamental Analysis",
    description: "Analyze financial statements and company valuations",
    icon: PieChart,
    lessons: 10,
    duration: "2h 15m",
    progress: 0,
    level: "Intermediate",
  },
  {
    id: 4,
    title: "Portfolio Management",
    description: "Build and manage a diversified investment portfolio",
    icon: Wallet,
    lessons: 8,
    duration: "1h 50m",
    progress: 0,
    level: "Advanced",
  },
  {
    id: 5,
    title: "Cryptocurrency Trading",
    description: "Understand crypto markets and trading strategies",
    icon: Coins,
    lessons: 14,
    duration: "3h 20m",
    progress: 20,
    level: "Intermediate",
  },
  {
    id: 6,
    title: "Forex Trading",
    description: "Learn currency trading and forex market dynamics",
    icon: Globe,
    lessons: 11,
    duration: "2h 40m",
    progress: 0,
    level: "Advanced",
  },
];

const lessons = [
  {
    id: 1,
    title: "What is the Stock Market?",
    duration: "12 min",
    completed: true,
    type: "video",
  },
  {
    id: 2,
    title: "Understanding Stock Prices",
    duration: "15 min",
    completed: true,
    type: "video",
  },
  {
    id: 3,
    title: "How to Read Stock Charts",
    duration: "18 min",
    completed: true,
    type: "video",
  },
  {
    id: 4,
    title: "Types of Stock Orders",
    duration: "14 min",
    completed: false,
    type: "video",
  },
  {
    id: 5,
    title: "Quiz: Stock Market Basics",
    duration: "10 min",
    completed: false,
    type: "quiz",
  },
];

const glossary = [
  {
    term: "Bull Market",
    definition:
      "A market condition where prices are rising or expected to rise, characterized by optimism and investor confidence.",
  },
  {
    term: "Bear Market",
    definition:
      "A market condition where prices are falling, typically by 20% or more from recent highs, often accompanied by pessimism.",
  },
  {
    term: "P/E Ratio",
    definition:
      "Price-to-Earnings ratio measures a company's current share price relative to its earnings per share.",
  },
  {
    term: "Market Cap",
    definition:
      "Market Capitalization is the total market value of a company's outstanding shares, calculated as share price × total shares.",
  },
  {
    term: "Dividend",
    definition:
      "A portion of a company's earnings distributed to shareholders, usually on a quarterly basis.",
  },
  {
    term: "IPO",
    definition:
      "Initial Public Offering is when a private company offers shares to the public for the first time.",
  },
  {
    term: "Blue Chip",
    definition:
      "Shares of well-established companies with a history of stable earnings and dividend payments.",
  },
  {
    term: "Volatility",
    definition:
      "A statistical measure of the dispersion of returns for a given security or market index.",
  },
];

export default function LearnPage() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredGlossary = glossary.filter(
    (item) =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-500/10 text-green-600";
      case "Intermediate":
        return "bg-yellow-500/10 text-yellow-600";
      case "Advanced":
        return "bg-red-500/10 text-red-600";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Learn Trading</h1>
        <p className="text-muted-foreground">
          Master the skills you need to become a successful trader
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Courses</p>
              <p className="text-2xl font-bold text-foreground">6</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold text-foreground">12</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Hours Learned</p>
              <p className="text-2xl font-bold text-foreground">8.5</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Award className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Certificates</p>
              <p className="text-2xl font-bold text-foreground">1</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="courses" className="space-y-6">
        <TabsList>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="glossary">Glossary</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-6">
          {/* Course Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">
                All Courses
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {courses.map((course) => (
                  <Card
                    key={course.id}
                    className={`cursor-pointer transition-all hover:border-primary/50 ${
                      selectedCourse.id === course.id
                        ? "border-primary ring-1 ring-primary"
                        : ""
                    }`}
                    onClick={() => setSelectedCourse(course)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <course.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-foreground truncate">
                              {course.title}
                            </h3>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                            {course.description}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-3 h-3" />
                              {course.lessons} lessons
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {course.duration}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full ${getLevelColor(
                                course.level
                              )}`}
                            >
                              {course.level}
                            </span>
                            {course.progress > 0 && (
                              <div className="flex items-center gap-2 flex-1">
                                <Progress
                                  value={course.progress}
                                  className="h-1.5 flex-1"
                                />
                                <span className="text-xs text-muted-foreground">
                                  {course.progress}%
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Course Details */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">
                Course Content
              </h2>
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <selectedCourse.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">
                        {selectedCourse.title}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {selectedCourse.lessons} lessons •{" "}
                        {selectedCourse.duration}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {selectedCourse.progress > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium text-foreground">
                          {selectedCourse.progress}%
                        </span>
                      </div>
                      <Progress value={selectedCourse.progress} className="h-2" />
                    </div>
                  )}
                  {lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className={`flex items-center gap-3 p-3 rounded-lg border ${
                        lesson.completed
                          ? "bg-green-500/5 border-green-500/20"
                          : "bg-muted/30 border-border"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          lesson.completed
                            ? "bg-green-500 text-white"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {lesson.completed ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : lesson.type === "quiz" ? (
                          <Award className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium truncate ${
                            lesson.completed
                              ? "text-foreground"
                              : "text-foreground"
                          }`}
                        >
                          {lesson.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {lesson.duration}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  ))}
                  <Button className="w-full mt-4">
                    {selectedCourse.progress > 0
                      ? "Continue Learning"
                      : "Start Course"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="glossary" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Trading Glossary</CardTitle>
              <div className="relative mt-4">
                <input
                  type="text"
                  placeholder="Search terms..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredGlossary.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg border border-border hover:border-primary/30 transition-colors"
                  >
                    <h3 className="font-semibold text-foreground mb-1">
                      {item.term}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.definition}
                    </p>
                  </div>
                ))}
                {filteredGlossary.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    No terms found matching your search.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
