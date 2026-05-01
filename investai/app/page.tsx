"use client";

import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  Users,
  Award,
  ArrowRight,
  ChevronRight,
  LineChart,
  PieChart,
  Wallet,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: LineChart,
    title: "Real-Time Trading",
    description:
      "Practice trading with live market data simulation and instant order execution.",
  },
  {
    icon: Wallet,
    title: "Virtual Portfolio",
    description:
      "Start with ₹10,00,000 virtual cash and build your investment portfolio risk-free.",
  },
  {
    icon: PieChart,
    title: "Diversified Assets",
    description:
      "Trade stocks, mutual funds, crypto, gold, forex and more in one platform.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Track performance with detailed charts, P&L analysis and portfolio insights.",
  },
  {
    icon: Shield,
    title: "Risk-Free Learning",
    description:
      "Learn trading strategies without risking real money. Perfect for beginners.",
  },
  {
    icon: Zap,
    title: "Instant Execution",
    description:
      "Experience lightning-fast order execution just like real trading platforms.",
  },
];

const stats = [
  { value: "50K+", label: "Active Traders" },
  { value: "₹500Cr+", label: "Virtual Traded" },
  { value: "15+", label: "Asset Classes" },
  { value: "99.9%", label: "Uptime" },
];

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Student",
    content:
      "InvestAI helped me understand the stock market before investing real money. The paper trading feature is incredibly realistic!",
  },
  {
    name: "Priya Patel",
    role: "Working Professional",
    content:
      "I tested my trading strategies here for 3 months before going live. Best decision I ever made for my financial journey.",
  },
  {
    name: "Amit Kumar",
    role: "Entrepreneur",
    content:
      "The variety of assets available for paper trading is amazing. From stocks to crypto to forex - everything in one place.",
  },
];

export default function LandingPage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                InvestAI
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                How it Works
              </a>
              <a
                href="#testimonials"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Testimonials
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Start Paper Trading Today - 100% Free
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Master Trading Without
              <span className="text-primary"> Risking Real Money</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Practice trading stocks, mutual funds, crypto, gold, and forex
              with ₹10,00,000 virtual cash. Learn, experiment, and build
              confidence before investing real money.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="gap-2 px-8">
                  Start Free Trading
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="gap-2 px-8">
                  Watch Demo
                </Button>
              </Link>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            <div className="bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
              <div className="bg-muted/50 px-4 py-3 border-b border-border flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">
                      Total Portfolio Value
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      ₹12,45,678
                    </p>
                    <p className="text-sm text-green-600">+24.57% all time</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">
                      Today&apos;s P&L
                    </p>
                    <p className="text-2xl font-bold text-green-600">
                      +₹12,345
                    </p>
                    <p className="text-sm text-green-600">+1.23%</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">
                      Available Cash
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      ₹2,54,322
                    </p>
                    <p className="text-sm text-muted-foreground">Ready to invest</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-primary">
                  {stat.value}
                </p>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Learn Trading
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform gives you all the tools and features to
              practice and master trading strategies.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover:border-primary/50 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section
        id="how-it-works"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Start Trading in 3 Easy Steps
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started with paper trading in minutes. No credit card
              required.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Create Account",
                description:
                  "Sign up for free and get instant access to ₹10,00,000 virtual cash.",
                icon: Users,
              },
              {
                step: "02",
                title: "Choose Assets",
                description:
                  "Browse stocks, mutual funds, crypto, gold, forex and more to trade.",
                icon: Globe,
              },
              {
                step: "03",
                title: "Start Trading",
                description:
                  "Place orders, track performance, and learn from your trades risk-free.",
                icon: TrendingUp,
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-6">
                    <item.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-bold text-primary mb-2">
                    STEP {item.step}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%]">
                    <ChevronRight className="w-6 h-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Asset Classes Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Trade Multiple Asset Classes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Diversify your virtual portfolio across various asset classes
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Stocks", icon: "📈" },
              { name: "Mutual Funds", icon: "📊" },
              { name: "Crypto", icon: "₿" },
              { name: "Gold & Silver", icon: "🥇" },
              { name: "Forex", icon: "💱" },
              { name: "IPO", icon: "🚀" },
            ].map((asset, index) => (
              <Card
                key={index}
                className="group hover:border-primary/50 transition-colors cursor-pointer"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-3">{asset.icon}</div>
                  <p className="font-medium text-foreground">{asset.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Loved by Traders
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See what our users say about their paper trading experience
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Award key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-lg text-foreground mb-6">
                  &quot;{testimonials[activeTestimonial].content}&quot;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonials[activeTestimonial].name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[activeTestimonial].role}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveTestimonial(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === activeTestimonial
                            ? "bg-primary"
                            : "bg-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-primary to-primary/80 border-0">
            <CardContent className="p-8 sm:p-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Start Your Trading Journey?
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Join thousands of traders who are learning and practicing with
                InvestAI. Get ₹10,00,000 virtual cash instantly.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="gap-2 px-8"
                  >
                    Create Free Account
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8 text-primary-foreground/80">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm">No Credit Card</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm">100% Free</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm">Instant Access</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">
                  InvestAI
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Learn trading without risking real money. Practice with virtual
                cash.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Stocks</li>
                <li>Mutual Funds</li>
                <li>Crypto</li>
                <li>Gold & Silver</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Careers</li>
                <li>Blog</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Disclaimer</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} InvestAI. All rights reserved.
              Paper trading only - not real investments.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
