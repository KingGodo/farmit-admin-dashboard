"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface Ticket {
  id: number;
  subject: string;
  message: string;
  status: "Open" | "In Progress" | "Closed";
}

export default function SupportPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [tickets, setTickets] = useState<Ticket[]>([
    { id: 1, subject: "Cannot upload farm image", message: "The image upload keeps failing", status: "Open" },
    { id: 2, subject: "Dashboard slow", message: "The dashboard takes too long to load", status: "In Progress" },
  ]);

  const handleSubmitTicket = () => {
    if (!subject || !message) return;

    const newTicket: Ticket = {
      id: tickets.length + 1,
      subject,
      message,
      status: "Open",
    };

    setTickets([newTicket, ...tickets]);
    setSubject("");
    setMessage("");
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Support</h1>
        <p className="text-sm text-slate-500">
          Submit a ticket or view your support history
        </p>
      </div>

      {/* Submit Ticket */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">
            Submit a Support Ticket
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Subject</label>
            <Input
              placeholder="Issue subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Message</label>
            <Textarea
              placeholder="Describe your issue in detail"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={handleSubmitTicket}>
            Submit Ticket
          </Button>
        </CardFooter>
      </Card>

      {/* Ticket History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-800">
            Ticket History
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {tickets.length === 0 && (
            <p className="text-sm text-gray-500">No support tickets yet.</p>
          )}
          {tickets.map((ticket) => (
            <Card key={ticket.id} className="border border-gray-200">
              <CardContent className="space-y-1">
                <p className="font-medium text-slate-800">{ticket.subject}</p>
                <p className="text-sm text-slate-600">{ticket.message}</p>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded ${
                    ticket.status === "Open"
                      ? "bg-green-100 text-green-800"
                      : ticket.status === "In Progress"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {ticket.status}
                </span>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

    </div>
  );
}
