"use client";

import Image from "next/image";
import { useState } from "react";

const eventsData = [
  {
    title: "Web Development Workshop",
    date: "Mar 15, 2024",
    location: "Main Campus",
    description:
      "Learn modern web development with HTML, CSS, and JavaScript from industry experts.",
    image: "/images/event1.jpg",
  },
  {
    title: "Entrepreneurship Seminar",
    date: "Mar 22, 2024",
    location: "Auditorium",
    description:
      "Discover startup success stories and learn valuable lessons from experienced founders.",
    image: "/images/event2.jpg",
  },
  {
    title: "Innovation Hackathon",
    date: "Apr 05, 2024",
    location: "Tech Lab",
    description:
      "24-hour coding marathon to build innovative solutions for real-world problems.",
    image: "/images/event3.jpg",
  },
  {
    title: "Industry Connect Meet",
    date: "Apr 12, 2024",
    location: "Convention Hall",
    description:
      "Network with industry leaders and explore exciting career opportunities.",
    image: "/images/event4.jpg",
  },
  {
    title: "AI & Machine Learning Workshop",
    date: "Apr 20, 2024",
    location: "Lab 201",
    description:
      "Introduction to artificial intelligence and machine learning applications in business.",
    image: "/images/event5.jpg",
  },
  {
    title: "IP & Patent Rights Seminar",
    date: "May 10, 2024",
    location: "Seminar Room",
    description:
      "Understanding intellectual property rights and patent filing process.",
    image: "/images/event6.jpg",
  },
];

export default function Page() {
  const [visibleCount, setVisibleCount] = useState(3);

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

          {eventsData.slice(0, visibleCount).map((event, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-[230px] overflow-hidden">
                <Image
                  src={event.image}
                  fill
                  className="object-cover hover:scale-105 transition"
                  alt={event.title}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  {event.title}
                </h3>

                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  {event.description}
                </p>

                <div className="flex justify-between items-center text-sm text-slate-500 border-t pt-4">
                  <span>{event.location}</span>
                  <a href="#" className="text-blue-700 font-medium hover:underline">
                    Learn More →
                  </a>
                </div>
              </div>
            </div>
          ))}

        </div>

        {/* Load More */}
        {visibleCount < eventsData.length && (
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
