"use client";

import { useState } from "react";

export default function AddEditEvent() {
  const [form, setForm] = useState({
    title: "",
    date: "",
    description: "",
    banner: null,
    status: "Upcoming",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleFileChange(e) {
    setForm({ ...form, banner: e.target.files[0] });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Event Data:", form);
    // later → POST/PUT API call
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-700">
        Add / Edit Event
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded shadow p-6 space-y-6"
      >
        {/* Event Title */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Event Title
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Innovators Connect – Tandem 2025"
            className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            required
          />
        </div>

        {/* Event Date */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Event Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="mt-1 w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Description
          </label>
          <textarea
            name="description"
            rows="5"
            value={form.description}
            onChange={handleChange}
            placeholder="Two-week immersion programme for young researchers..."
            className="mt-1 w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Banner Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Event Banner
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mt-1"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Event Status
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="mt-1 w-full border rounded px-3 py-2"
          >
            <option value="Upcoming">Upcoming</option>
            <option value="Past">Past</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save Event
          </button>
        </div>
      </form>
    </div>
  );
}
