"use client";

import { useState } from "react";
import { Rocket, Calendar, TrendingUp, Clock, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ipoList } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function IPOPage() {
  const [appliedIPOs, setAppliedIPOs] = useState<string[]>([]);

  const upcomingIPOs = ipoList.filter((ipo) => ipo.status === "UPCOMING");
  const openIPOs = ipoList.filter((ipo) => ipo.status === "OPEN");
  const closedIPOs = ipoList.filter((ipo) => ipo.status === "CLOSED");

  const handleApply = (ipoId: string, ipoName: string) => {
    if (appliedIPOs.includes(ipoId)) {
      toast.info("Already applied", {
        description: `You have already applied for ${ipoName} IPO.`,
      });
      return;
    }

    setAppliedIPOs([...appliedIPOs, ipoId]);
    toast.success("IPO Application Submitted!", {
      description: `Your application for ${ipoName} IPO has been submitted.`,
    });
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const IPOCard = ({ ipo }: { ipo: typeof ipoList[0] }) => {
    const isApplied = appliedIPOs.includes(ipo.id);
    const isOpen = ipo.status === "OPEN";
    const isUpcoming = ipo.status === "UPCOMING";

    return (
      <Card className="bg-card">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-card-foreground">{ipo.name}</h3>
                <span className={cn(
                  "rounded px-2 py-0.5 text-xs font-medium",
                  ipo.status === "OPEN" && "bg-success/20 text-success",
                  ipo.status === "UPCOMING" && "bg-warning/20 text-warning-foreground",
                  ipo.status === "CLOSED" && "bg-muted text-muted-foreground"
                )}>
                  {ipo.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Price Range: ₹{ipo.priceRange}
              </p>
            </div>
            {ipo.gmp > 0 && (
              <div className="rounded-lg bg-success/10 px-3 py-1 text-center">
                <p className="text-xs text-success">GMP</p>
                <p className="text-lg font-bold text-success">+₹{ipo.gmp}</p>
              </div>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-muted-foreground">Issue Size</p>
              <p className="font-medium text-card-foreground">{ipo.issueSize}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Lot Size</p>
              <p className="font-medium text-card-foreground">{ipo.lotSize} shares</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Open Date</p>
              <p className="font-medium text-card-foreground">{formatDate(ipo.openDate)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Close Date</p>
              <p className="font-medium text-card-foreground">{formatDate(ipo.closeDate)}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              {isOpen && (
                <>
                  <Clock className="h-4 w-4 text-success" />
                  <span className="text-success">Applications Open</span>
                </>
              )}
              {isUpcoming && (
                <>
                  <Calendar className="h-4 w-4 text-warning" />
                  <span className="text-warning-foreground">Opens on {formatDate(ipo.openDate)}</span>
                </>
              )}
              {ipo.status === "CLOSED" && (
                <>
                  <XCircle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Applications Closed</span>
                </>
              )}
            </div>

            {isOpen && (
              <Button
                onClick={() => handleApply(ipo.id, ipo.name)}
                disabled={isApplied}
                className={isApplied ? "bg-success text-success-foreground" : ""}
              >
                {isApplied ? (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Applied
                  </>
                ) : (
                  "Apply Now"
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">IPO</h1>
        <p className="text-muted-foreground">Track and apply for upcoming Initial Public Offerings</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-card">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
              <Rocket className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Open IPOs</p>
              <p className="text-2xl font-bold text-card-foreground">{openIPOs.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
              <Calendar className="h-6 w-6 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Upcoming IPOs</p>
              <p className="text-2xl font-bold text-card-foreground">{upcomingIPOs.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Applied</p>
              <p className="text-2xl font-bold text-card-foreground">{appliedIPOs.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* IPO Tabs */}
      <Tabs defaultValue="open" className="w-full">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="open" className="flex items-center gap-2">
            <Rocket className="h-4 w-4" />
            Open ({openIPOs.length})
          </TabsTrigger>
          <TabsTrigger value="upcoming" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Upcoming ({upcomingIPOs.length})
          </TabsTrigger>
          <TabsTrigger value="closed" className="flex items-center gap-2">
            <XCircle className="h-4 w-4" />
            Closed ({closedIPOs.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="open" className="mt-6">
          {openIPOs.length === 0 ? (
            <Card className="bg-card">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Rocket className="h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium text-card-foreground">No Open IPOs</h3>
                <p className="mt-1 text-muted-foreground">Check back later for new IPO opportunities</p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-4">
              {openIPOs.map((ipo) => (
                <IPOCard key={ipo.id} ipo={ipo} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="upcoming" className="mt-6">
          {upcomingIPOs.length === 0 ? (
            <Card className="bg-card">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium text-card-foreground">No Upcoming IPOs</h3>
                <p className="mt-1 text-muted-foreground">Stay tuned for new IPO announcements</p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-4">
              {upcomingIPOs.map((ipo) => (
                <IPOCard key={ipo.id} ipo={ipo} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="closed" className="mt-6">
          {closedIPOs.length === 0 ? (
            <Card className="bg-card">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <XCircle className="h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium text-card-foreground">No Closed IPOs</h3>
                <p className="mt-1 text-muted-foreground">Recent IPO history will appear here</p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-4">
              {closedIPOs.map((ipo) => (
                <IPOCard key={ipo.id} ipo={ipo} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Applied IPOs */}
      {appliedIPOs.length > 0 && (
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">Your IPO Applications</CardTitle>
            <CardDescription>Track your IPO application status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {appliedIPOs.map((ipoId) => {
                const ipo = ipoList.find((i) => i.id === ipoId);
                if (!ipo) return null;
                return (
                  <div key={ipoId} className="flex items-center justify-between rounded-lg bg-secondary/50 p-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-success" />
                      <div>
                        <p className="font-medium text-card-foreground">{ipo.name}</p>
                        <p className="text-xs text-muted-foreground">Lot Size: {ipo.lotSize} shares</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-warning-foreground">Pending</p>
                      <p className="text-xs text-muted-foreground">Allotment awaited</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
