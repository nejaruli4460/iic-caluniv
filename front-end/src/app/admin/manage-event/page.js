import { SquarePen, Trash, Eye } from "lucide-react";
import Link from "next/link";
export default function ManageEvents() {
  const events = [
    {
      id: 1,
      title: "Innovators Connect – Tandem 2025",
      date: "2025-06-10",
      status: "Upcoming",
    },
    {
      id: 2,
      title: "Startup Awareness Program",
      date: "2024-11-15",
      status: "Past",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-gray-700">
        Manage Events
      </h1>

      {/* Add Event Button */}
      <div className="flex justify-end">
        <button className="px-4 py-2 bg-blue-900 text-white rounded hover:bg-green-700">
          <Link href="/admin/manage-event/add"> + Add Event</Link>
        </button>
      </div>

      {/* Events Table */}
      <div className="bg-white rounded shadow">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {events.map((event) => (
              <tr
                key={event.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-3">{event.id}</td>
                <td className="p-3">{event.title}</td>
                <td className="p-3">{event.date}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${event.status === "Upcoming"
                        ? "bg-blue-100 text-green-600"
                        : "bg-gray-200 text-red-600"
                      }`}
                  >
                    {event.status}
                  </span>
                </td>
                <td className="p-3 grid grid-cols-3 gap-2">
                  {event.status === "Upcoming" && (
                  <Link
                    href={`/admin/manage-event/${event.id}/edit`}
                    className="flex justify-center text-blue-600 hover:text-blue-800"
                    title="Edit Event"
                  >
                    <SquarePen />
                  </Link>
                  )}

                  {/* 👁 View */}
                  <Link
                    href={`/admin/manage-event/${event.id}/view`}
                    className="flex justify-center text-green-600 hover:text-green-800"
                    title="View Event"
                  >
                    <Eye />
                  </Link>
                  <Trash className="text-red-600 hover:text-red-800 cursor-pointer" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
