"use client";

import { Plus, Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const farms = [
  {
    id: 1,
    name: "Green Valley Farm",
    location: "Gweru, Midlands",
    crop: "Maize",
    size: "12 ha",
    status: "Active",
  },
  {
    id: 2,
    name: "Sunrise Fields",
    location: "Kwekwe",
    crop: "Soya Beans",
    size: "8 ha",
    status: "Active",
  },
  {
    id: 3,
    name: "Mhofu Plot",
    location: "Zvishavane",
    crop: "Sorghum",
    size: "5 ha",
    status: "Inactive",
  },
];

export default function FarmsPage() {
  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Farms
          </h1>
          <p className="text-sm text-slate-500">
            Manage registered farms and plots
          </p>
        </div>

        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="mr-2 h-4 w-4" />
          Add Farm
        </Button>
      </div>

      {/* Search */}
      <Card className="border-slate-200">
        <CardContent className="p-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search farms by name or location..."
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {/* Farms Table */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">
            Registered Farms
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b">
                <tr className="text-left text-slate-600">
                  <th className="px-6 py-3 font-medium">Farm Name</th>
                  <th className="px-6 py-3 font-medium">Location</th>
                  <th className="px-6 py-3 font-medium">Crop</th>
                  <th className="px-6 py-3 font-medium">Size</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {farms.map((farm) => (
                  <tr
                    key={farm.id}
                    className="hover:bg-slate-50 transition"
                  >
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {farm.name}
                    </td>

                    <td className="px-6 py-4 text-slate-600 flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {farm.location}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {farm.crop}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {farm.size}
                    </td>

                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          farm.status === "Active"
                            ? "default"
                            : "secondary"
                        }
                        className={
                          farm.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-600"
                        }
                      >
                        {farm.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
