"use client";

import { useState } from "react";
import axios from "axios";

const initialForm = {
  iicId: "",
  userName: "",
  emailId: "",
  Password: "",
  status: "active",
};

export default function UserForm({ onClose, onUserCreated }) {
  const [formData, setFormData] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const onInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => payload.append(key, value));

      if (imageFile) {
        payload.append("image", imageFile);
      }

      const res = await axios.post("http://localhost:8080/api/users", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (onUserCreated) {
        onUserCreated(res.data);
      }

      setFormData(initialForm);
      setImageFile(null);
      if (onClose) onClose();
    } catch (err) {
      console.error("Failed to create user:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700" />

      <div className="flex items-start justify-between gap-4 p-6 pb-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Add New User</h2>
          <p className="text-sm text-slate-500">Create an account and set access details.</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 p-6 pt-3 md:grid-cols-2">
        

        <label className="space-y-1">
          <span className="text-xs font-medium text-slate-600">Full Name</span>
          <input
            name="userName"
            value={formData.userName}
            onChange={onInputChange}
            required
            placeholder="John Doe"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-blue-400 transition focus:ring-2"
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs font-medium text-slate-600">Email</span>
          <input
            type="email"
            name="emailId"
            value={formData.emailId}
            onChange={onInputChange}
            required
            placeholder="john@example.com"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-blue-400 transition focus:ring-2"
          />
        </label>

        

        <label className="space-y-1">
          <span className="text-xs font-medium text-slate-600">Status</span>
          <select
            name="status"
            value={formData.status}
            onChange={onInputChange}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-blue-400 transition focus:ring-2"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-medium text-slate-600">User Role</span>
          <select
            name="role"
            value={formData.Role}
            onChange={onInputChange}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-blue-400 transition focus:ring-2"
          >
            <option value="active">Member</option>
            <option value="inactive">Admin</option>
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-medium text-slate-600">Photo</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-blue-400 transition file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-1 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-200 focus:ring-2"
          />
        </label>

        <div className="md:col-span-2 flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Creating..." : "Create User"}
          </button>
        </div>
      </form>
    </div>
  );
}
