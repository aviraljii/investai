"use client";

import { useState } from "react";
import { Bell, Plus, Trash2, ToggleLeft, ToggleRight, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { stocks } from "@/lib/data";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function AlertsPage() {
  const { alerts, addAlert, removeAlert, toggleAlert } = useAppStore();
  const [selectedStock, setSelectedStock] = useState(stocks[0].symbol);
  const [alertType, setAlertType] = useState<"PRICE_ABOVE" | "PRICE_BELOW" | "STOP_LOSS">("PRICE_ABOVE");
  const [targetPrice, setTargetPrice] = useState("");

  const selectedStockData = stocks.find((s) => s.symbol === selectedStock);

  const handleAddAlert = () => {
    const price = Number(targetPrice);
    if (!price || price <= 0) {
      toast.error("Invalid price", { description: "Please enter a valid target price." });
      return;
    }

    addAlert({
      symbol: selectedStock,
      type: alertType,
      targetPrice: price,
      currentPrice: selectedStockData?.price || 0,
      isActive: true,
    });

    toast.success("Alert created!", {
      description: `You will be notified when ${selectedStock} ${
        alertType === "PRICE_ABOVE" ? "goes above" : alertType === "PRICE_BELOW" ? "goes below" : "hits stop-loss at"
      } ${formatCurrency(price)}`,
    });

    setTargetPrice("");
  };

  const handleRemoveAlert = (id: string) => {
    removeAlert(id);
    toast.success("Alert removed");
  };

  const handleToggleAlert = (id: string) => {
    toggleAlert(id);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getAlertTypeLabel = (type: string) => {
    switch (type) {
      case "PRICE_ABOVE":
        return "Price Above";
      case "PRICE_BELOW":
        return "Price Below";
      case "STOP_LOSS":
        return "Stop Loss";
      default:
        return type;
    }
  };

  const activeAlerts = alerts.filter((a) => a.isActive);
  const inactiveAlerts = alerts.filter((a) => !a.isActive);

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Price Alerts</h1>
        <p className="text-muted-foreground">Get notified when stocks reach your target price</p>
      </div>

      {/* Create Alert Card */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Plus className="h-5 w-5 text-primary" />
            Create New Alert
          </CardTitle>
          <CardDescription>Set up price alerts for your favorite stocks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-5">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-card-foreground">Stock</label>
              <Select value={selectedStock} onValueChange={setSelectedStock}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {stocks.map((stock) => (
                    <SelectItem key={stock.symbol} value={stock.symbol}>
                      {stock.symbol} - {stock.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedStockData && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Current: {formatCurrency(selectedStockData.price)}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-card-foreground">Alert Type</label>
              <Select value={alertType} onValueChange={(v) => setAlertType(v as typeof alertType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PRICE_ABOVE">Price Above</SelectItem>
                  <SelectItem value="PRICE_BELOW">Price Below</SelectItem>
                  <SelectItem value="STOP_LOSS">Stop Loss</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-card-foreground">Target Price</label>
              <Input
                type="number"
                placeholder="Enter price"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
              />
            </div>

            <div className="flex items-end">
              <Button onClick={handleAddAlert} className="w-full">
                <Bell className="mr-2 h-4 w-4" />
                Create Alert
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-card">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Bell className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Alerts</p>
              <p className="text-2xl font-bold text-card-foreground">{alerts.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
              <ToggleRight className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Alerts</p>
              <p className="text-2xl font-bold text-success">{activeAlerts.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <ToggleLeft className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Inactive Alerts</p>
              <p className="text-2xl font-bold text-muted-foreground">{inactiveAlerts.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts List */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">Your Alerts</CardTitle>
          <CardDescription>Manage your price alerts</CardDescription>
        </CardHeader>
        <CardContent>
          {alerts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Bell className="h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium text-card-foreground">No Alerts</h3>
              <p className="mt-1 text-muted-foreground">Create your first price alert above</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {alerts.map((alert) => {
                const stock = stocks.find((s) => s.symbol === alert.symbol);
                const currentPrice = stock?.price || alert.currentPrice;

                return (
                  <div
                    key={alert.id}
                    className={cn(
                      "flex items-center justify-between rounded-lg p-4",
                      alert.isActive ? "bg-secondary/50" : "bg-muted/30 opacity-60"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg",
                        alert.type === "PRICE_ABOVE" && "bg-success/20",
                        alert.type === "PRICE_BELOW" && "bg-primary/20",
                        alert.type === "STOP_LOSS" && "bg-destructive/20"
                      )}>
                        {alert.type === "PRICE_ABOVE" && <TrendingUp className="h-5 w-5 text-success" />}
                        {alert.type === "PRICE_BELOW" && <TrendingDown className="h-5 w-5 text-primary" />}
                        {alert.type === "STOP_LOSS" && <AlertTriangle className="h-5 w-5 text-destructive" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-card-foreground">{alert.symbol}</p>
                          <span className={cn(
                            "rounded px-2 py-0.5 text-xs font-medium",
                            alert.type === "PRICE_ABOVE" && "bg-success/20 text-success",
                            alert.type === "PRICE_BELOW" && "bg-primary/20 text-primary",
                            alert.type === "STOP_LOSS" && "bg-destructive/20 text-destructive"
                          )}>
                            {getAlertTypeLabel(alert.type)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Target: {formatCurrency(alert.targetPrice)} | Current: {formatCurrency(currentPrice)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleAlert(alert.id)}
                        className={alert.isActive ? "text-success" : "text-muted-foreground"}
                      >
                        {alert.isActive ? (
                          <ToggleRight className="h-5 w-5" />
                        ) : (
                          <ToggleLeft className="h-5 w-5" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveAlert(alert.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
