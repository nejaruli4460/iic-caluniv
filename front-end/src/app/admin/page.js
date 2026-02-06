import React from "react";

const stats = [
  { label: "Total Events", value: "128", delta: "+12%" },
  { label: "Innovations", value: "34", delta: "+6%" },
  { label: "Collaborations", value: "19", delta: "+3%" },
  { label: "Users", value: "1,240", delta: "+9%" },
];

const activity = [
  { title: "New event added", meta: "Startup Summit 2026 • 2 hours ago" },
  { title: "Gallery updated", meta: "Annual Tech Fest • 1 day ago" },
  { title: "New user registered", meta: "Rahul D. • 2 days ago" },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Overview of events, innovation, and engagement.
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          Last 30 days
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
          >
            <div className="text-xs uppercase tracking-wide text-slate-500">
              {stat.label}
            </div>
            <div className="mt-2 flex items-end justify-between">
              <div className="text-2xl font-semibold text-gray-900">
                {stat.value}
              </div>
              <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                {stat.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Event Growth
              </h2>
              <p className="text-sm text-gray-500">
                Monthly events created
              </p>
            </div>
            <div className="text-xs text-slate-500">Jan–Dec</div>
          </div>

          <div className="mt-6 h-48">
            <svg viewBox="0 0 600 180" className="h-full w-full">
              <defs>
                <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M20,140 L80,110 L140,120 L200,80 L260,95 L320,60 L380,70 L440,35 L500,55 L560,30"
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M20,140 L80,110 L140,120 L200,80 L260,95 L320,60 L380,70 L440,35 L500,55 L560,30 L560,170 L20,170 Z"
                fill="url(#lineFill)"
              />
              {[
                [20, 140],
                [80, 110],
                [140, 120],
                [200, 80],
                [260, 95],
                [320, 60],
                [380, 70],
                [440, 35],
                [500, 55],
                [560, 30],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="4" fill="#2563eb" />
              ))}
            </svg>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Activity
          </h2>
          <p className="text-sm text-gray-500">
            Latest updates in the admin panel
          </p>
          <div className="mt-5 space-y-4">
            {activity.map((item) => (
              <div key={item.title} className="rounded-lg bg-slate-50 p-3">
                <div className="text-sm font-medium text-slate-800">
                  {item.title}
                </div>
                <div className="text-xs text-slate-500">{item.meta}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
