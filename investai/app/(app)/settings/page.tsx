"use client";

import { useState } from "react";
import { User, Shield, CreditCard, Settings as SettingsIcon, Sun, Moon, Eye, EyeOff, CheckCircle, Clock, XCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function SettingsPage() {
  const {
    user,
    updateUser,
    applyDemat,
    theme,
    toggleTheme,
    currency,
    setCurrency,
    defaultOrderType,
    setDefaultOrderType,
    riskLevel,
    setRiskLevel,
  } = useAppStore();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [panNumber, setPanNumber] = useState(user?.panNumber || "");
  const [aadhaarNumber, setAadhaarNumber] = useState(user?.aadhaarNumber || "");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const handleSaveProfile = () => {
    updateUser({ name, email });
    toast.success("Profile updated successfully");
  };

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    toast.success("Password changed successfully");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleApplyDemat = () => {
    if (!panNumber || panNumber.length !== 10) {
      toast.error("Please enter a valid PAN number");
      return;
    }
    if (!aadhaarNumber || aadhaarNumber.length !== 12) {
      toast.error("Please enter a valid Aadhaar number");
      return;
    }
    applyDemat(panNumber, aadhaarNumber);
    toast.success("Demat application submitted", {
      description: "Your application is being processed.",
    });
  };

  const getDematStatusBadge = () => {
    switch (user?.dematStatus) {
      case "APPROVED":
        return (
          <span className="flex items-center gap-1 rounded-full bg-success/20 px-3 py-1 text-sm font-medium text-success">
            <CheckCircle className="h-4 w-4" />
            Approved
          </span>
        );
      case "PENDING":
        return (
          <span className="flex items-center gap-1 rounded-full bg-warning/20 px-3 py-1 text-sm font-medium text-warning-foreground">
            <Clock className="h-4 w-4" />
            Pending
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
            <XCircle className="h-4 w-4" />
            Not Applied
          </span>
        );
    }
  };

  const loginHistory = [
    { date: "Jan 16, 2024 10:30 AM", device: "Chrome on Windows", location: "Jaipur, India" },
    { date: "Jan 15, 2024 09:15 AM", device: "Safari on iPhone", location: "Jaipur, India" },
    { date: "Jan 14, 2024 08:45 AM", device: "Chrome on Windows", location: "Jaipur, India" },
    { date: "Jan 13, 2024 11:20 AM", device: "Firefox on Mac", location: "Delhi, India" },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="demat" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            Demat Account
          </TabsTrigger>
          <TabsTrigger value="preferences" className="flex items-center gap-2">
            <SettingsIcon className="h-4 w-4" />
            Preferences
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="mt-6">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground">Profile Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                  <p className="text-lg font-medium text-card-foreground">{user?.name}</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-card-foreground">Full Name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-card-foreground">Email</label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <Button onClick={handleSaveProfile} className="w-fit">
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="mt-6">
          <div className="flex flex-col gap-6">
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Change Password</CardTitle>
                <CardDescription>Update your account password</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-card-foreground">Current Password</label>
                  <div className="relative">
                    <Input
                      type={showCurrentPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-card-foreground">New Password</label>
                    <div className="relative">
                      <Input
                        type={showNewPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password"
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-card-foreground">Confirm Password</label>
                    <div className="relative">
                      <Input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm new password"
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <Button onClick={handleChangePassword} className="w-fit">
                  Change Password
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Two-Factor Authentication</CardTitle>
                <CardDescription>Add an extra layer of security to your account</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-card-foreground">Enable 2FA</p>
                    <p className="text-sm text-muted-foreground">Require a verification code when logging in</p>
                  </div>
                  <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Login Activity</CardTitle>
                <CardDescription>Recent login history for your account</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3">
                  {loginHistory.map((login, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                      <div>
                        <p className="font-medium text-card-foreground">{login.device}</p>
                        <p className="text-xs text-muted-foreground">{login.location}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{login.date}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Demat Tab */}
        <TabsContent value="demat" className="mt-6">
          <Card className="bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-card-foreground">Demat Account</CardTitle>
                  <CardDescription>Open your demat account for trading</CardDescription>
                </div>
                {getDematStatusBadge()}
              </div>
            </CardHeader>
            <CardContent>
              {user?.dematStatus === "APPROVED" ? (
                <div className="rounded-lg bg-success/10 p-4">
                  <p className="font-medium text-success">Your Demat account is active!</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    You can now trade stocks on NSE and BSE with your virtual balance.
                  </p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    <div className="rounded bg-background p-3">
                      <p className="text-xs text-muted-foreground">PAN Number</p>
                      <p className="font-mono font-medium text-card-foreground">{user.panNumber}</p>
                    </div>
                    <div className="rounded bg-background p-3">
                      <p className="text-xs text-muted-foreground">Aadhaar Number</p>
                      <p className="font-mono font-medium text-card-foreground">XXXX XXXX {user.aadhaarNumber?.slice(-4)}</p>
                    </div>
                  </div>
                </div>
              ) : user?.dematStatus === "PENDING" ? (
                <div className="rounded-lg bg-warning/10 p-4">
                  <p className="font-medium text-warning-foreground">Application under review</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Your demat account application is being processed. This usually takes 1-2 business days.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <p className="text-sm text-muted-foreground">
                    To start trading, you need to open a Demat account. Please provide your KYC details below.
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-card-foreground">PAN Number</label>
                      <Input
                        value={panNumber}
                        onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                        placeholder="ABCDE1234F"
                        maxLength={10}
                        className="font-mono"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-card-foreground">Aadhaar Number</label>
                      <Input
                        value={aadhaarNumber}
                        onChange={(e) => setAadhaarNumber(e.target.value.replace(/\D/g, ""))}
                        placeholder="123456789012"
                        maxLength={12}
                        className="font-mono"
                      />
                    </div>
                  </div>

                  <div className="rounded-lg border border-border p-4">
                    <p className="text-sm font-medium text-card-foreground">Document Upload (Simulation)</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      In a real application, you would upload your PAN card and Aadhaar documents here.
                    </p>
                    <Button variant="outline" className="mt-3" disabled>
                      Upload Documents
                    </Button>
                  </div>

                  <Button onClick={handleApplyDemat} className="w-fit">
                    Submit Application
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="mt-6">
          <div className="flex flex-col gap-6">
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Appearance</CardTitle>
                <CardDescription>Customize how the app looks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {theme === "light" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    <div>
                      <p className="font-medium text-card-foreground">Theme</p>
                      <p className="text-sm text-muted-foreground">
                        {theme === "light" ? "Light mode" : "Dark mode"}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" onClick={toggleTheme}>
                    {theme === "light" ? "Switch to Dark" : "Switch to Light"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Trading Preferences</CardTitle>
                <CardDescription>Configure your default trading settings</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-card-foreground">Currency</label>
                    <Select value={currency} onValueChange={(v) => setCurrency(v as "INR" | "USD")}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-card-foreground">Default Order Type</label>
                    <Select value={defaultOrderType} onValueChange={(v) => setDefaultOrderType(v as "MARKET" | "LIMIT")}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MARKET">Market Order</SelectItem>
                        <SelectItem value="LIMIT">Limit Order</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-card-foreground">Risk Level</label>
                    <Select value={riskLevel} onValueChange={(v) => setRiskLevel(v as "LOW" | "MEDIUM" | "HIGH")}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="LOW">Low Risk</SelectItem>
                        <SelectItem value="MEDIUM">Medium Risk</SelectItem>
                        <SelectItem value="HIGH">High Risk</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
