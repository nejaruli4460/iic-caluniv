"use client";

import { SquarePen, Trash, Eye, ImageIcon, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [addLoading, setAddLoading] = useState(false);
  const [failedBanners, setFailedBanners] = useState(() => new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8080/api/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
      });
  }, []);

  const openDeleteConfirm = (eventId) => {
    setDeleteTarget(eventId);
    setConfirmOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const res = await fetch(
        `http://localhost:8080/api/events/${deleteTarget}`,
        { method: "DELETE" }
      );
      if (!res.ok) {
        throw new Error("Delete failed");
      }
      setEvents((prev) => prev.filter((e) => e.EventId !== deleteTarget));
      setConfirmOpen(false);
      setDeleteTarget(null);
    } catch (error) {
      console.error("delete failed", error);
    } finally {
      setDeleteLoading(false);
    }
  };
  const eventStatus = (e) => {
    const today = new Date();
    if (new Date(e) >= today) {
      return "upcoming";
    }
    return "past";
  };

  const markBannerFailed = (id) => {
    setFailedBanners((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Manage Events
          </h1>
          <p className="text-sm text-gray-500">
            Review, update, and organize all events in one place.
          </p>
        </div>

        <Link
          href="/admin/manage-event/add"
          onClick={() => setAddLoading(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-800 transition"
        >
          {addLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Opening...
            </>
          ) : (
            <>
              <span className="text-lg leading-none">+</span>
              Add Event
            </>
          )}
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Banner</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {events.map((event) => (
              <tr
                key={event.EventId}
                className="border-t hover:bg-gray-50/80 transition"
              >
                <td className="p-3 font-medium text-gray-700">
                  {event.EventId}
                </td>
                <td className="p-3 text-gray-800">{event.Title}</td>
                <td className="p-3">
                  {(() => {
                    const bannerId = event.Banner ?? event.EventId;
                    const banner = `http://localhost:8080/api/events/image/${bannerId}`;
                    if (!banner || failedBanners.has(event.EventId)) {
                      return (
                        <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                          <ImageIcon className="h-3.5 w-3.5" />
                          No image
                        </span>
                      );
                    }
                    return (
                      <div className="relative inline-flex items-center">
                        <div className="group relative">
                          <div
                            className="h-9 w-12 rounded-md border border-gray-200 bg-center bg-cover"
                            style={{ backgroundImage: `url(${banner})` }}
                          />
                          <div className="pointer-events-none absolute left-14 top-1/2 z-50 hidden -translate-y-1/2 rounded-lg border border-gray-200 bg-white p-1 shadow-lg group-hover:block">
                            <img
                              src={banner}
                              alt="Event banner preview"
                              onError={() => markBannerFailed(event.EventId)}
                              className="h-28 w-44 rounded-md object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </td>
                <td className="p-3">{event.eventDate}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      eventStatus(event.eventDate) === "upcoming"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {eventStatus(event.eventDate)}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    {eventStatus(event.eventDate) === "upcoming" && (
                      <Link
                        href={`/admin/manage-event/${event.EventId}/edit`}
                        className="flex justify-center text-blue-600 hover:text-blue-800"
                        title="Edit Event"
                      >
                        <SquarePen />
                      </Link>
                    )}

                    <Link
                      href={`/admin/manage-event/${event.EventId}/view`}
                      className="flex justify-center text-green-600 hover:text-green-800"
                      title="View Event"
                    >
                      <Eye />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openDeleteConfirm(event.EventId)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete Event"
                    >
                      <Trash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete event?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. The event will be permanently removed.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setConfirmOpen(false)}
              disabled={deleteLoading}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={deleteLoading}
            >
              {deleteLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
