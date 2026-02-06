"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function PastEvents() {
  const [events, setEvents] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    fetch("http://localhost:8080/api/events")
      .then(res => res.json())
      .then(data => {
        const today = new Date();
        const past = data.filter(e => new Date(e.eventDate) < today);
        setEvents(past);
      });
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Past Events
        </h1>
        <p className="text-blue-100 mt-2">
          Highlights from our previous events and activities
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
              <div className="relative h-[230px] overflow-hidden">
                <Image
                  src={`http://localhost:8080/api/events/image/${event.Banner}`}
                  fill
                  className="object-cover hover:scale-105 transition"
                  alt={event.Title}
                />
              </div>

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
                  <span className="text-slate-400 italic">
                    Completed
                  </span>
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
