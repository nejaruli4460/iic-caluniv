"use client";

import { Bell, UserCircle } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-14 bg-white border-b flex items-center justify-between px-4 shadow-sm">
      <span className="font-semibold text-gray-700">
        IIC – Calcutta University
      </span>

      <div className="flex items-center gap-4">
        <Bell className="text-gray-600" size={20} />
        <UserCircle className="text-gray-600" size={26} />
      </div>
    </header>
  );
}
