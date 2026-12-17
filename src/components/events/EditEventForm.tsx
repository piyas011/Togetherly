"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ImagePlus,
  Loader2,
  MapPin,
  PencilLine,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Event } from "../../../types/type";

const categories = [
  "Environment",
  "Donation",
  "Community",
  "Education",
  "Health",
  "Social Service",
  "Animal Welfare",
  "Other",
];

type EventForm = {
  title: string;
  category: string;
  description: string;
  date: string;
  image: string;
  location: string;
  maxParticipants: string;
};

export default function EditEventForm({ event }: { event: Event }) {
  const router = useRouter();
  const [form, setForm] = useState<EventForm>({
    title: event.title,
    category: event.category,
    description: event.description,
    date: event.date.slice(0, 10),
    image: event.image,
    location: event.location,
    maxParticipants: String(event.maxParticipants),
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateField = (name: keyof EventForm, value: string) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (submitEvent: FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    setError("");

    const maxParticipants = Number(form.maxParticipants);
    if (!Number.isInteger(maxParticipants) || maxParticipants < 1) {
      setError("Maximum participants must be at least 1.");
      return;
    }

    const updatedEvent = {
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      date: form.date,
      image: form.image.trim(),
      location: form.location.trim(),
      maxParticipants,
    };

    try {
      setLoading(true);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events/${event._id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedEvent),
        },
      );

      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          result.message || result.error || "Failed to update event.",
        );
      }

      router.push("/manage-events");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background py-8 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/manage-events"
            className="mb-5 inline-flex h-10 items-center justify-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:hover:text-[#22A052]"
          >
            <ArrowLeft aria-hidden="true" className="mr-2 size-4" />
            Back to manage events
          </Link>

          <div>
            <Badge className="mb-3 border-0 bg-emerald-50 text-[#228B45] hover:bg-emerald-50 dark:bg-emerald-950/40 dark:text-[#22A052]">
              <PencilLine aria-hidden="true" className="mr-1 size-3" />
              Edit Event
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Update your event details
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              Review the information below and make any changes to your
              community event.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          <Card className="rounded-2xl border-border bg-card shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                  <CalendarDays aria-hidden="true" className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-xl">Event Information</CardTitle>
                  <CardDescription className="mt-1">
                    Edit the name, category, date, and description.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Event Title *</Label>
                <Input
                  id="title"
                  name="title"
                  defaultValue={form.title}
                  onChange={(inputEvent) =>
                    updateField("title", inputEvent.target.value)
                  }
                  required
                  minLength={5}
                  maxLength={100}
                  className="h-12 bg-background"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Event Category *</Label>
                  <select
                    id="category"
                    name="category"
                    defaultValue={form.category}
                    onChange={(inputEvent) =>
                      updateField("category", inputEvent.target.value)
                    }
                    required
                    className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none transition focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    {!categories.includes(form.category) && (
                      <option defaultValue={form.category}>
                        {form.category}
                      </option>
                    )}
                    {categories.map((category) => (
                      <option key={category} defaultValue={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Event Date *</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    defaultValue={form.date}
                    onChange={(inputEvent) =>
                      updateField("date", inputEvent.target.value)
                    }
                    required
                    className="h-12 bg-background"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Event Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={form.description}
                  onChange={(inputEvent) =>
                    updateField("description", inputEvent.target.value)
                  }
                  required
                  minLength={20}
                  maxLength={1500}
                  rows={5}
                  className="resize-none bg-background leading-7"
                />
                <p className="text-right text-xs text-muted-foreground">
                  {form.description.length}/1500 characters
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border bg-card shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                  <MapPin aria-hidden="true" className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-xl">Location & Capacity</CardTitle>
                  <CardDescription className="mt-1">
                    Update where your event takes place and its attendance cap.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="location">Event Location *</Label>
                <Input
                  id="location"
                  name="location"
                  defaultValue={form.location}
                  onChange={(inputEvent) =>
                    updateField("location", inputEvent.target.value)
                  }
                  required
                  className="h-12 bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxParticipants">Maximum Participants *</Label>
                <Input
                  id="maxParticipants"
                  name="maxParticipants"
                  type="number"
                  min="1"
                  defaultValue={form.maxParticipants}
                  onChange={(inputEvent) =>
                    updateField("maxParticipants", inputEvent.target.value)
                  }
                  required
                  className="h-12 bg-background"
                />
                <p className="text-xs text-muted-foreground">
                  <Users aria-hidden="true" className="mr-1 inline size-3.5" />
                  Currently registered: {event.participants}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border bg-card shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                  <ImagePlus aria-hidden="true" className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-xl">Event Cover Image</CardTitle>
                  <CardDescription className="mt-1">
                    Change the image URL or keep the current cover.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="image">Image URL *</Label>
                <Input
                  id="image"
                  name="image"
                  type="url"
                  defaultValue={form.image}
                  onChange={(inputEvent) =>
                    updateField("image", inputEvent.target.value)
                  }
                  required
                  className="h-12 bg-background"
                />
              </div>
              {form.image && (
                <div className="relative aspect-16/7 overflow-hidden rounded-xl border border-border bg-muted">
                  <Image
                    src={form.image}
                    alt={`${form.title} cover preview`}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-cover"
                  />
                  <Badge className="absolute bottom-3 left-3 border-0 bg-black/70 text-white hover:bg-black/70">
                    Image Preview
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
            >
              {error}
            </div>
          )}

          <Card className="rounded-2xl border-border bg-card shadow-sm">
            <CardContent className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="size-10 shrink-0 overflow-hidden rounded-full bg-muted">
                  <Image
                    src={event.avatar}
                    alt=""
                    width={40}
                    height={40}
                    unoptimized
                    className="size-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    Organized by {event.organizer}
                  </p>
                  <p className="text-xs text-muted-foreground">{event.role}</p>
                </div>
              </div>
              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <Link
                  href="/manage-events"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-input bg-background px-6 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#228B45] px-7 text-sm font-bold text-white transition hover:bg-[#176b34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-[#22A052] dark:text-gray-950 dark:hover:bg-[#28b45f]"
                >
                  {loading ? (
                    <>
                      <Loader2
                        aria-hidden="true"
                        className="size-4 animate-spin"
                      />
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 aria-hidden="true" size={16} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </main>
  );
}
