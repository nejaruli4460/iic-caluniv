"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function ViewEvent() {
  const { id } = useParams();
  const eventId = Number(id);

  // 🔹 Static mock events
  const events = [
    {
      id: 1,
      title: "Innovators Connect – Tandem 2025",
      date: "2025-06-10",
      description:
        "A two-week immersion programme connecting young innovators from India and Germany.",
      banner: "/images/event-gallery/cu-1.jpg", // public/events/event1.jpg
    },
    {
      id: 2,
      title: "Startup Awareness Program",
      date: "2024-11-15",
      description:
        "An awareness session for early-stage founders on funding and incubation.",
      banner: "/events/event2.jpg",
    },
  ];

  const event = events.find(ev => ev.id === eventId);

  if (!event) return <p className="p-6">Event not found</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-5">
      {/* 🖼 Banner */}
      <div className="relative w-full h-64 rounded-xl overflow-hidden shadow">
        <Image
          src={event.banner}
          alt={event.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* 📌 Content */}
      <h2 className="text-3xl font-bold text-gray-800">
        {event.title}
      </h2>

      <p className="text-gray-500">
        📅 {event.date}
      </p>

      <p className="text-gray-700 leading-relaxed">
        {event.description}
      </p>

      {/* 🔗 Actions */}
      <div className="pt-4">
        <Link
          href={`/admin/manage-event/${eventId}/edit`}
          className="inline-flex items-center gap-2 text-blue-600 hover:underline"
        >
          ✏️ Edit Event
        </Link>
      </div>
    </div>
  );
}
