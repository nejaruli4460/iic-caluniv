"use client";

import { useState } from "react";
import Image from "next/image";

const galleries = [
  {
    name: "Council Meeting",
    images: ["cu-1.jpg", "cu-2.jpg", "cu-3.jpeg", "cu-4.jpeg"],
  },
  {
    name: "Startup Events",
    images: ["cu-5.jpg", "cu-6.jpg", "cu-7.jpg"],
  },
];

export default function Page() {
  const [activeGallery, setActiveGallery] = useState(null);

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Gallery
        </h1>
        <p className="text-blue-100 mt-2">
          Events & Activities at IIC, University of Calcutta
        </p>
      </div>

      {/* Gallery Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        {/* Folder View */}
        {!activeGallery && (
          <div className="grid md:grid-cols-3 gap-10">
            {galleries.map((gallery, index) => (
              <div
                key={index}
                onClick={() => setActiveGallery(gallery)}
                className="cursor-pointer bg-white border border-slate-200 rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
              >
                <Image
                  src={`/gallery/${gallery.images[0]}`}
                  width={400}
                  height={250}
                  className="w-full h-56 object-cover"
                  alt={gallery.name}
                />

                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-blue-900 mb-1">
                    {gallery.name}
                  </h3>
                  <p className="text-slate-500 text-sm">
                    {gallery.images.length} Photos
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Gallery View */}
        {activeGallery && (
          <div>
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-semibold text-blue-900">
                {activeGallery.name}
              </h2>
              <button
                onClick={() => setActiveGallery(null)}
                className="px-5 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition"
              >
                Back to Gallery
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {activeGallery.images.map((img, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
                >
                  <Image
                    src={`/gallery/${img}`}
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover hover:scale-105 transition"
                    alt="Gallery Image"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* CTA */}
      <div className="bg-blue-900 py-20 text-center">
        <h2 className="text-white text-3xl font-semibold mb-4">
          Explore Our Innovation Journey
        </h2>
        <p className="text-blue-100 mb-8">
          Discover moments from our events, workshops and startup programs.
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-900 px-10 py-3 rounded-md font-semibold hover:bg-slate-100 transition"
        >
          Contact IIC
        </a>
      </div>

    </div>
  );
}
