"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function UpcomingEvents() {
  const [events, setEvents] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    fetch("http://localhost:8080/api/events")
      .then(res => res.json())
      .then(data => {
        const today = new Date();
        const upcoming = data.filter(e => new Date(e.eventDate) >= today);
        setEvents(upcoming);
      });
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Upcoming Events
        </h1>
        <p className="text-blue-100 mt-2">
          Stay updated with our latest innovation and entrepreneurship activities
        </p>
      </div>

      {/* Events Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {events.slice(0, visibleCount).map(event => (
            <div
              key={event.EventId}
              className="bg-white border border-slate-200 rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
            >
              {/* Image */}
              {/* Image */}
{event.Banner && (
  <div className="relative h-[230px] overflow-hidden">
    <Image
      src={`http://localhost:8080/api/events/image/${event.Banner}`}
      fill
      className="object-cover hover:scale-105 transition"
      alt={event.Title}
    />
  </div>
)}
              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  {event.Title}
                </h3>

                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  {event.Description}
                </p>

                <div className="flex justify-between items-center text-sm text-slate-500 border-t pt-4">
                  <span>
                    {new Date(event.eventDate).toDateString()}
                  </span>
                  <a className="text-blue-700 font-medium hover:underline">
                    Learn More →
                  </a>
                </div>
              </div>
            </div>
          ))}

        </div>

        {/* Load More */}
        {visibleCount < events.length && (
          <div className="text-center mt-16">
            <button
              onClick={() => setVisibleCount(visibleCount + 3)}
              className="bg-blue-800 hover:bg-blue-900 text-white px-10 py-3 rounded-md font-medium transition shadow-md"
            >
              Load More Events
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
