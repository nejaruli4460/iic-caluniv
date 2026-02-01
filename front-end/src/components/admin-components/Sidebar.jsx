"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  CalendarPlus,
  Network,
  Lightbulb,
  Handshake,
  Megaphone,
  Image,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const menu = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Manage Events", href: "/admin/manage-event", icon: CalendarPlus },
  { name: "IIC Structure", href: "/admin/iic-structure", icon: Network },
  { name: "Add Innovation", href: "#", icon: Lightbulb },
  { name: "Add Collaboration", href: "#", icon: Handshake },
  { name: "Manage Announcement", href: "#", icon: Megaphone },
  { name: "Event Gallery", href: "#", icon: Image },
  { name: "Manage Users", href: "#", icon: Users },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-15" : "w-50"
      } bg-blue-900 text-slate-200 transition-all duration-300 h-[35rem] overflow-hidden`}
    >
      {/* Logo */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-slate-700">
        {!collapsed && (
          <span className="font-bold tracking-wide">Admin Panel</span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hover:bg-slate-700 p-1 rounded"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      {/* Menu */}
      <nav className="mt-4 space-y-1">
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-4 px-4 py-3 hover:bg-slate-700 transition rounded-r-full"
            >
              <Icon size={20} />
              {!collapsed && (
                <span className="text-sm">{item.name}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
