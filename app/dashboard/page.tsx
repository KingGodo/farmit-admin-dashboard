"use client";

import {
  Sprout,
  Users,
  ClipboardList,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  {
    title: "Total Farms",
    value: "24",
    icon: Sprout,
    trend: "+12%",
  },
  {
    title: "Registered Farmers",
    value: "186",
    icon: Users,
    trend: "+8%",
  },
  {
    title: "Active Activities",
    value: "42",
    icon: ClipboardList,
    trend: "+5%",
  },
  {
    title: "Yield Reports",
    value: "16",
    icon: BarChart3,
    trend: "+3%",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            Overview of your agricultural operations
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ title, value, icon: Icon, trend }) => (
          <Card key={title} className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                {title}
              </CardTitle>
              <Icon className="h-4 w-4 text-slate-400" />
            </CardHeader>

            <CardContent>
              <div className="text-2xl font-semibold text-slate-900">
                {value}
              </div>

              <p className="mt-1 flex items-center gap-1 text-xs text-green-600">
                {trend}
                <ArrowUpRight className="h-3 w-3" />
                <span className="text-slate-400">from last month</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">
            Recent Activity
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <p className="text-slate-700">
              🌱 New farm <span className="font-medium">Green Valley</span> added
            </p>
            <span className="text-xs text-slate-400">2 hours ago</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <p className="text-slate-700">
              👨🏽‍🌾 Farmer <span className="font-medium">T. Moyo</span> registered
            </p>
            <span className="text-xs text-slate-400">Yesterday</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <p className="text-slate-700">
              📊 Yield report submitted for <span className="font-medium">Maize</span>
            </p>
            <span className="text-xs text-slate-400">2 days ago</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
