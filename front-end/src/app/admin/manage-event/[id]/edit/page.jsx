"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditEvent() {
  const router = useRouter();
  const { id } = useParams();
  const eventId = Number(id);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    date: "",
    description: "",
    banner: null,
    bannerUrl: "",
  });
  const [bannerPreview, setBannerPreview] = useState("");

  useEffect(() => {
    async function loadEvent() {
      try {
        const res = await fetch(`http://localhost:8080/api/events/${eventId}`);
        if (!res.ok) throw new Error("Failed to load event");
        const data = await res.json();

        setForm({
          title: data?.Title || data?.title || "",
          date: data?.eventDate || data?.date || "",
          description:
            data?.Desc ||
            data?.description ||
            data?.Description ||
            data?.eventDescription ||
            "",
          banner: null,
          bannerUrl:
            data?.bannerUrl ||
            data?.BannerUrl ||
            data?.image ||
            data?.Image ||
            (data?.Banner
              ? `http://localhost:8080/api/events/image/${data.Banner}`
              : `http://localhost:8080/api/events/image/${eventId}`),
        });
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

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "banner") {
      const file = files?.[0] || null;
      setForm((prev) => ({ ...prev, banner: file }));
      if (file) {
        const nextUrl = URL.createObjectURL(file);
        setBannerPreview(nextUrl);
      } else {
        setBannerPreview("");
      }
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    return () => {
      if (bannerPreview) {
        URL.revokeObjectURL(bannerPreview);
      }
    };
  }, [bannerPreview]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("id", eventId);
      formData.append("title", form.title);
      formData.append("date", form.date);
      formData.append("Desc", form.description);
      if (form.banner) {
        formData.append("banner", form.banner);
      }

      const res = await fetch(
        `http://localhost:8080/api/events/update/${eventId}`,
        { method: "PUT", body: formData }
      );
      if (!res.ok) throw new Error("Update failed");

      router.push("/admin/manage-event");
    } catch (err) {
      setError("Failed to update event");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="p-6">Loading event...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-6 border border-slate-100"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Edit Event
            </h2>
            <p className="text-sm text-gray-500">
              Update event details and banner.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            ID: {eventId}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Event Title
          </label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter event title"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Event Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Describe the event..."
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Banner (optional)
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <input
                type="file"
                name="banner"
                accept="image/*"
                onChange={handleChange}
                className="w-full text-sm"
              />
            </div>
            <div className="h-16 w-28 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden">
              {bannerPreview || form.bannerUrl ? (
                <img
                  src={bannerPreview || form.bannerUrl}
                  alt="Current banner"
                  className="h-full w-full object-cover"
                  onError={() =>
                    setForm((prev) => ({ ...prev, bannerUrl: "" }))
                  }
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-xs text-slate-400">
                  No image
                </div>
              )}
            </div>
          </div>
        </div>
        </div>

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
            disabled={saving}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition disabled:opacity-60"
          >
            {saving ? "Updating..." : "Update Event"}
          </button>
        </div>
      </form>
    </div>
  );
}
