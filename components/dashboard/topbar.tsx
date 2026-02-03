"use client";

import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      
      {/* Left */}
      <div className="flex items-center gap-3">
        <Search className="h-4 w-4 text-slate-400" />
        <Input
          placeholder="Search farms, activities..."
          className="h-9 w-64 text-sm"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5 text-slate-600" />
        </Button>

        {/* User */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-medium">
            K
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-700">
              King Godo
            </p>
            <p className="text-xs text-slate-400">
              Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
