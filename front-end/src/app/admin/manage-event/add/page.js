"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Loader2, Save, Trash2, ArrowLeft } from "lucide-react";

/* ---------------- VALIDATION SCHEMA ---------------- */
const eventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  date: z.string().nonempty("Event date is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  banner: z.any().refine((file) => file instanceof File, {
    message: "Event banner is required",
  }),
});

export default function AddEvent() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(eventSchema),
  });

  function handleClear() {
    reset();
  }

  async function onSubmit(data) {
    setLoading(true);

    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("Desc", data.description);
    formData.append("date", data.date);
    formData.append("banner", data.banner);
    formData.append("id", 1);

    try {
      await axios.post("http://localhost:8080/api/events/add", formData);

      toast.success("Event saved successfully 🎉");
      setOpenDialog(true);
    } catch (error) {
      toast.error("Failed to save event ❌");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded shadow p-6 space-y-6 max-w-4xl mx-auto"
      >
        <h1 className="text-xl font-semibold text-gray-700">
          Add / Edit Event
        </h1>

        {/* Title */}
        <div>
          <input
            {...register("title")}
            placeholder="Event Title"
            className="w-full border px-3 py-2 rounded"
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        {/* Date */}
        <div>
          <input
            type="date"
            {...register("date")}
            className="w-full border px-3 py-2 rounded"
          />
          {errors.date && (
            <p className="text-red-500 text-sm">{errors.date.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <textarea
            {...register("description")}
            rows={4}
            placeholder="Event Description"
            className="w-full border px-3 py-2 rounded"
          />
          {errors.description && (
            <p className="text-red-500 text-sm">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Banner */}
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setValue("banner", e.target.files[0])}
          />
          {errors.banner && (
            <p className="text-red-500 text-sm">{errors.banner.message}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleClear}
            disabled={loading}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear
          </Button>

          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Event
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Success Dialog */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Event Added Successfully 🎉</DialogTitle>
          </DialogHeader>

          <p className="text-sm text-gray-600">
            What would you like to do next?
          </p>

          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                handleClear();
                setOpenDialog(false);
              }}
            >
              Stay on this page
            </Button>

            <Button onClick={() => router.push("/admin/manage-event")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go to Manage Events
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
