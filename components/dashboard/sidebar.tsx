"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sprout,
  ClipboardList,
  BarChart3,
  Users,
  CreditCard,
  Settings,
  LifeBuoy,
} from "lucide-react";

const links = [
  {
    section: "Main",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { name: "Farms", href: "/dashboard/farms", icon: Sprout },
      { name: "Activities", href: "/dashboard/activities", icon: ClipboardList },
      { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    ],
  },
  {
    section: "Management",
    items: [
      { name: "Farmers", href: "/dashboard/farmers", icon: Users },
      { name: "Plans & Billing", href: "/dashboard/billing", icon: CreditCard },
    ],
  },
  {
    section: "System",
    items: [
      { name: "Settings", href: "/dashboard/settings", icon: Settings },
      { name: "Support", href: "/dashboard/support", icon: LifeBuoy },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 w-64 border-r border-slate-200 bg-white px-4 py-6">
      
      {/* Brand */}
      <div className="mb-8 px-2">
        <h1 className="text-xl font-semibold tracking-tight text-green-600">
          FARMIT
        </h1>
        <p className="text-xs text-slate-500">
          Smart agriculture platform
        </p>
      </div>

      {/* Navigation */}
      <nav className="space-y-6">
        {links.map((group) => (
          <div key={group.section}>
            <p className="mb-2 px-2 text-xs font-semibold uppercase text-slate-400">
              {group.section}
            </p>

            <div className="space-y-1">
              {group.items.map(({ name, href, icon: Icon }) => {
                const active = pathname === href;

                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors
                      ${
                        active
                          ? "bg-green-50 text-green-700"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                  >
                    <Icon className="h-4 w-4" />
                    {name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-4 left-4 right-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} FARMIT
      </div>
    </aside>
  );
}
