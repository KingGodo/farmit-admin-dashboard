"use client";

import { Home, Users, MessageSquare, BarChart2 } from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-lg min-h-screen p-6 flex flex-col justify-between">
      <div className="space-y-8">
        {/* Logo */}
        <div className="text-2xl font-bold text-green-700">FARMIT</div>

        {/* Navigation */}
        <nav className="space-y-4">
          <Link href="/dashboard" className="flex items-center space-x-3 text-gray-700 hover:text-green-700 font-medium">
            <Home size={20} /> <span>Dashboard</span>
          </Link>

          <Link href="/dashboard/farmers" className="flex items-center space-x-3 text-gray-700 hover:text-green-700 font-medium">
            <Users size={20} /> <span>Farmers</span>
          </Link>

          <Link href="/dashboard/messages" className="flex items-center space-x-3 text-gray-700 hover:text-green-700 font-medium">
            <MessageSquare size={20} /> <span>Messages</span>
          </Link>

          <Link href="/dashboard/analytics" className="flex items-center space-x-3 text-gray-700 hover:text-green-700 font-medium">
            <BarChart2 size={20} /> <span>Analytics</span>
          </Link>
        </nav>
      </div>

      <div className="text-sm text-gray-400">
        © {new Date().getFullYear()} FARMIT
      </div>
    </aside>
  );
}
