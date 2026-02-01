"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditEvent() {
  const router = useRouter();
  const { id } = useParams();
  const eventId = Number(id);

  const [event, setEvent] = useState(null);

  // 🔹 Static mock events
  const events = [
    {
      id: 1,
      title: "Innovators Connect – Tandem 2025",
      date: "2025-06-10",
      description:
        "A two-week immersion programme connecting young innovators from India and Germany.",
      status: "Upcoming",
    },
    {
      id: 2,
      title: "Startup Awareness Program",
      date: "2024-11-15",
      description:
        "An awareness session for early-stage founders on funding and incubation.",
      status: "Past",
    },
  ];

  useEffect(() => {
    const found = events.find(ev => ev.id === eventId);
    setEvent(found);
  }, [eventId]);

  function handleSubmit(e) {
    e.preventDefault();

    const updatedEvent = {
      ...event,
      title: e.target.title.value,
      date: e.target.date.value,
      description: e.target.description.value,
    };

    console.log("Updated Event (SIMULATED):", updatedEvent);

    router.push(`/admin/manage-event/${eventId}/edit`);
  }

  if (!event) return <p className="p-6">Loading event...</p>;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 space-y-5"
      >
        <h2 className="text-2xl font-semibold text-gray-800">
          Edit Event
        </h2>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Event Title
          </label>
          <input
            name="title"
            defaultValue={event.title}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter event title"
            required
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Event Date
          </label>
          <input
            type="date"
            name="date"
            defaultValue={event.date}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Description
          </label>
          <textarea
            name="description"
            defaultValue={event.description}
            rows={4}
            className="w-full border rounded-lg px-3 py-2 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Describe the event..."
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Update Event
          </button>
        </div>
      </form>
    </div>
  );
}
