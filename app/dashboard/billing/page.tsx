"use client";

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const plans = [
  { name: "Basic", price: "$0", features: ["1 farm", "Email support"], status: "Current" },
  { name: "Pro", price: "$49/mo", features: ["Up to 5 farms", "Priority support", "Analytics"], status: "Available" },
  { name: "Enterprise", price: "$199/mo", features: ["Unlimited farms", "Dedicated support", "Advanced Analytics"], status: "Available" },
];

export default function BillingPage() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Billing & Plans</h1>
          <p className="text-sm text-slate-500">
            Manage your subscription plans and billing information
          </p>
        </div>
      </div>

      {/* Plans Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">
            Available Plans
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plan</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Features</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plans.map((plan) => (
                <TableRow key={plan.name}>
                  <TableCell className="font-medium">{plan.name}</TableCell>
                  <TableCell>{plan.price}</TableCell>
                  <TableCell>
                    <ul className="list-disc pl-5 text-slate-600 text-sm">
                      {plan.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </TableCell>
                  <TableCell>
                    {plan.status === "Current" ? (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                        Current
                      </span>
                    ) : (
                      <span className="bg-slate-200 text-slate-600 px-2 py-1 rounded-full text-xs font-medium">
                        {plan.status}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    {plan.status !== "Current" && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                        Upgrade
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Billing Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">
            Billing Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-slate-600 text-sm">
          <p><strong>Card:</strong> **** **** **** 1234</p>
          <p><strong>Next Billing Date:</strong> 15 February 2026</p>
          <p><strong>Billing Email:</strong> kingtgodo@gmail.com</p>
        </CardContent>
        <CardFooter>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            Update Billing Info
          </Button>
        </CardFooter>
      </Card>

    </div>
  );
}
