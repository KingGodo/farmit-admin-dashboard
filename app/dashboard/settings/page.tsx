"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  const [name, setName] = useState("King Tichaona Godo");
  const [email, setEmail] = useState("kingtgodo@gmail.com");
  const [password, setPassword] = useState("");
  const [notifications, setNotifications] = useState(true);

  const handleSaveProfile = () => {
    console.log("✅ Profile updated:", { name, email, password, notifications });
    alert("Profile settings saved!");
    setPassword(""); // clear password after save
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
            />
          </div>

          <div className="space-y-2">
            <Label>Email Address</Label>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
          </div>

          <div className="space-y-2">
            <Label>Change Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between">
            <Label>Notifications</Label>
            <Switch
              checked={notifications}
              onCheckedChange={(checked) => setNotifications(checked)}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={handleSaveProfile}>
            Save Changes
          </Button>
        </CardFooter>
      </Card>

      {/* Account Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">
            Account Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-600">
          <p><strong>Account ID:</strong> 1234567890</p>
          <p><strong>Role:</strong> Admin</p>
          <p><strong>Joined:</strong> 1 January 2025</p>
        </CardContent>
        <CardFooter>
          <Button variant="destructive" className="text-white">
            Delete Account
          </Button>
        </CardFooter>
      </Card>

    </div>
  );
}
