import React from 'react'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-gray-700">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow">
          Total Events
        </div>
        <div className="bg-white p-4 rounded shadow">
          Innovations
        </div>
        <div className="bg-white p-4 rounded shadow">
          Users
        </div>
      </div>
    </div>
  );
}

