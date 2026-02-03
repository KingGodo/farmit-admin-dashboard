"use client";

import {
  BarChart3,
  Users,
  Tractor,
  Leaf,
  AlertTriangle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const stats = [
  {
    title: "Total Farmers",
    value: "1,284",
    icon: Users,
    trend: "+8%",
    description: "Registered farmers",
  },
  {
    title: "Total Farms",
    value: "842",
    icon: Tractor,
    trend: "+5%",
    description: "Active farms",
  },
  {
    title: "Crops Tracked",
    value: "3,126",
    icon: Leaf,
    trend: "+12%",
    description: "Crop records",
  },
  {
    title: "Disease Alerts",
    value: "94",
    icon: AlertTriangle,
    trend: "-3%",
    description: "This month",
  },
];

const topDiseases = [
  { name: "Maize Leaf Blight", cases: 312 },
  { name: "Fall Armyworm", cases: 248 },
  { name: "Grey Leaf Spot", cases: 197 },
  { name: "Maize Streak Virus", cases: 143 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Analytics
        </h1>
        <p className="text-sm text-slate-500">
          Insights and performance metrics across the FARMIT platform
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title} className="border-slate-200">
              <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-slate-500" />
              </CardHeader>

              <CardContent className="space-y-1">
                <div className="text-2xl font-semibold text-slate-900">
                  {stat.value}
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={
                      stat.trend.startsWith("-")
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }
                  >
                    {stat.trend}
                  </Badge>
                  <span className="text-xs text-slate-500">
                    {stat.description}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Lower Section */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* Placeholder Chart */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-800 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-slate-500" />
              Crop Health Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center rounded-md border border-dashed border-slate-300 text-sm text-slate-400">
              Chart placeholder (Recharts coming next)
            </div>
          </CardContent>
        </Card>

        {/* Top Diseases */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-800">
              Most Reported Diseases
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topDiseases.map((disease) => (
              <div
                key={disease.name}
                className="flex items-center justify-between"
              >
                <span className="text-sm text-slate-700">
                  {disease.name}
                </span>
                <span className="text-sm font-medium text-slate-900">
                  {disease.cases}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
