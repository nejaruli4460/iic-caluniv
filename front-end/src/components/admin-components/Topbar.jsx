"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, UserCircle, ArrowLeft, ArrowRight } from "lucide-react";

export default function Topbar() {
  const router = useRouter();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-14 bg-white border-b flex items-center justify-between px-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => router.back()}
            className="p-2 rounded-md hover:bg-gray-100 text-gray-600"
            aria-label="Go back"
            title="Back"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => router.forward()}
            className="p-2 rounded-md hover:bg-gray-100 text-gray-600"
            aria-label="Go forward"
            title="Forward"
          >
            <ArrowRight size={18} />
          </button>
        </div>
        <span className="font-semibold text-gray-700">
          IIC - Calcutta University
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-500 tabular-nums">
          {now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })}
        </span>
        <Bell className="text-gray-600" size={20} />
        <UserCircle className="text-gray-600" size={26} />
      </div>
    </header>
  );
}
