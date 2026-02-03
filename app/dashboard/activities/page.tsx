"use client";

import {
  Bell,
  User,
  Tractor,
  Leaf,
  Settings,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const activities = [
  {
    id: 1,
    type: "Farm Added",
    description: "Green Valley Farm was registered",
    user: "Admin",
    time: "2 hours ago",
    icon: Tractor,
    status: "Success",
  },
  {
    id: 2,
    type: "Crop Updated",
    description: "Maize crop updated for Sunrise Fields",
    user: "Extension Officer",
    time: "5 hours ago",
    icon: Leaf,
    status: "Success",
  },
  {
    id: 3,
    type: "Settings Changed",
    description: "System alert thresholds updated",
    user: "Admin",
    time: "Yesterday",
    icon: Settings,
    status: "Info",
  },
  {
    id: 4,
    type: "User Login",
    description: "Officer logged in from Gweru",
    user: "Officer",
    time: "2 days ago",
    icon: User,
    status: "Info",
  },
];

export default function ActivitiesPage() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Activities
        </h1>
        <p className="text-sm text-slate-500">
          System activity and recent actions across the platform
        </p>
      </div>

      {/* Activity Feed */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800 flex items-center gap-2">
            <Bell className="h-4 w-4 text-slate-500" />
            Recent Activity
          </CardTitle>
        </CardHeader>

        <CardContent className="divide-y p-0">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.id}
                className="flex items-start gap-4 px-6 py-4 hover:bg-slate-50 transition"
              >
                {/* Icon */}
                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-slate-600" />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-800">
                      {activity.type}
                    </p>
                    <Badge
                      variant="secondary"
                      className={
                        activity.status === "Success"
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }
                    >
                      {activity.status}
                    </Badge>
                  </div>

                  <p className="text-sm text-slate-600">
                    {activity.description}
                  </p>

                  <p className="text-xs text-slate-400">
                    {activity.user} • {activity.time}
                  </p>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
