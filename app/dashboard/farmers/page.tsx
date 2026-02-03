"use client";

import {
  Users,
  MapPin,
  Tractor,
  Phone,
  Plus,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const farmers = [
  {
    id: 1,
    name: "Tawanda Moyo",
    phone: "+263 77 851 3990",
    province: "Midlands",
    farms: 2,
    status: "Active",
  },
  {
    id: 2,
    name: "Rudo Chikonde",
    phone: "+263 71 234 9876",
    province: "Mashonaland West",
    farms: 1,
    status: "Active",
  },
  {
    id: 3,
    name: "Blessing Ncube",
    phone: "+263 78 556 2211",
    province: "Matabeleland South",
    farms: 3,
    status: "Inactive",
  },
];

export default function FarmersPage() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Farmers
          </h1>
          <p className="text-sm text-slate-500">
            Manage registered farmers and their farms
          </p>
        </div>

        <Button className="bg-green-600 hover:bg-green-700 gap-2">
          <Plus className="h-4 w-4" />
          Add Farmer
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-slate-600 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Farmers
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            1,284
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-slate-600 flex items-center gap-2">
              <Tractor className="h-4 w-4" />
              Total Farms
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            842
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-slate-600 flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Provinces Covered
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            8
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-slate-600 flex items-center gap-2">
              <Phone className="h-4 w-4" />
              WhatsApp Users
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            97%
          </CardContent>
        </Card>
      </div>

      {/* Farmers Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">
            Registered Farmers
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Province</TableHead>
                <TableHead>Farms</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {farmers.map((farmer) => (
                <TableRow key={farmer.id}>
                  <TableCell className="font-medium">
                    {farmer.name}
                  </TableCell>

                  <TableCell className="text-slate-600">
                    {farmer.phone}
                  </TableCell>

                  <TableCell className="text-slate-600">
                    {farmer.province}
                  </TableCell>

                  <TableCell>
                    {farmer.farms}
                  </TableCell>

                  <TableCell>
                    <Badge
                      className={
                        farmer.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-200 text-slate-600"
                      }
                    >
                      {farmer.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

    </div>
  );
}
