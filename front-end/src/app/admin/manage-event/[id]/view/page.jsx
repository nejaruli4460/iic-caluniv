"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, CalendarDays, ImageIcon, Loader2 } from "lucide-react";

export default function ViewEvent() {
  const { id } = useParams();
  const router = useRouter();
  const eventId = Number(id);

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEvent() {
      try {
        const res = await fetch(`http://localhost:8080/api/events/${eventId}`);
        if (!res.ok) throw new Error("Failed to load event");
        const data = await res.json();
        setEvent(data);
      } catch (err) {
        setError("Failed to load event");
      } finally {
        setLoading(false);
      }
    }

    if (!Number.isNaN(eventId)) {
      loadEvent();
    }
  }, [eventId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading event...
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-sm text-red-600">{error || "Event not found"}</p>
      </div>
    );
  }

  const title = event?.Title || event?.title || "Untitled Event";
  const date = event?.eventDate || event?.date || "";
  const description =
    event?.Desc ||
    event?.description ||
    event?.Description ||
    event?.eventDescription ||
    "";
  const bannerId = event?.Banner ?? event?.EventId ?? eventId;
  const bannerUrl =
    event?.bannerUrl ||
    event?.BannerUrl ||
    event?.image ||
    event?.Image ||
    `http://localhost:8080/api/events/image/${bannerId}`;

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <div className="text-xs text-slate-500">Event ID: {eventId}</div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          <div className="relative h-72 w-full bg-slate-100">
            {bannerUrl ? (
              <Image
                src={bannerUrl}
                alt={title}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-400">
                <ImageIcon className="h-6 w-6" />
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6 text-white">
              <h1 className="text-2xl font-semibold">{title}</h1>
              {date && (
                <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {date}
                </div>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-500">Description</h2>
              <p className="mt-2 text-slate-700 leading-relaxed">
                {description || "No description provided."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                Status: {new Date(date) >= new Date() ? "Upcoming" : "Past"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
