"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLoader } from "@/components/context/loader-context";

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
  { name: "Manage Users", href: "/admin/manage-user", icon: Users },
  { name: "Query Resolve", href: "#", icon: Users },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { startLoading, stopLoading } = useLoader();

  // stop loader after route change
  useEffect(() => {
    stopLoading();
  }, [pathname, stopLoading]);

  const handleNavClick = () => {
    startLoading(); // works even on SAME route
  };

  return (
    <aside
      className={`
        ${collapsed ? "w-16" : "w-60"}
        bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950
        text-slate-100
        transition-all duration-300
        h-[35rem]
        overflow-hidden
        border-r border-white/10 shadow-xl
      `}
    >
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-white/10">
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wide">
              Admin Panel
            </span>
            <span className="text-[11px] text-slate-400">
              IIC Control
            </span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Menu */}
      <nav className="mt-3 space-y-1">
        {menu.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={handleNavClick}
              title={collapsed ? item.name : undefined}
              className={`
                relative group flex items-center gap-3 px-3 py-2.5 mx-2
                rounded-xl overflow-hidden
                transition-all duration-300
                ${
                  active
                    ? "bg-white/10 text-white shadow-inner"
                    : "hover:bg-white/5 text-slate-200"
                }
              `}
            >
              {/* Ripple */}
              <span className="absolute inset-0 bg-white/10 opacity-0 group-active:opacity-100 transition" />

              {/* Active glow bar */}
              {active && (
                <span className="absolute left-0 top-0 h-full w-1 bg-cyan-300 rounded-r-full" />
              )}

              {/* Icon */}
              <Icon
                size={20}
                className={`
                  transition-transform
                  ${active ? "text-cyan-200" : "text-slate-300"}
                  group-hover:translate-x-0.5
                `}
              />

              {!collapsed && (
                <span className="text-sm font-medium">{item.name}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
