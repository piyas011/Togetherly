"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  CalendarDays,
  ImagePlus,
  MapPin,
  Plus,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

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
  organizerId: string;
  organizer: string;
  role: string;
  avatar: string;
  maxParticipants: string;
};

const initialForm: EventForm = {
  title: "",
  category: "",
  description: "",
  date: "",
  image: "",
  location: "",
  organizerId: "",
  organizer: "",
  role: "",
  avatar: "",
  maxParticipants: "",
};

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function CreateEventPage() {
  const [form, setForm] = useState<EventForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const todayDate = useSyncExternalStore(
    () => () => {},
    getTodayDate,
    () => "",
  );

  const updateField = (name: keyof EventForm, value: string) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const router = useRouter();
  const { data } = authClient.useSession();
  const userName = data?.user.name;
  const userEmail = data?.user.email;
  const userId = data?.user.id;
  const avatar = data?.user.image;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!form.category) {
      setError("Please select an event category.");
      return;
    }

    if (form.date <= (todayDate || getTodayDate())) {
      setError("Please select a future event date.");
      return;
    }

    const maxParticipants = Number(form.maxParticipants);

    if (!Number.isInteger(maxParticipants) || maxParticipants < 1) {
      setError("Maximum participants must be at least 1.");
      return;
    }

    const eventData = {
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      date: form.date,
      image: form.image.trim(),
      location: form.location.trim(),
      organizerId: userId,
      organizer: userName,
      organizerEmail: userEmail,

      avatar: avatar,
      participants: 0,
      maxParticipants,
    };

    try {
      setLoading(true);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(eventData),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to create event.");
      }

      setMessage("Your event has been created successfully!");
      setForm(initialForm);
      router.push("/manage-events");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }

    console.log(eventData);
  };

  return (
    <main className="min-h-screen bg-white py-10 dark:bg-[#111827]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/upcoming-events"
            className="mb-5 -ml-3 inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:hover:text-[#22A052]"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to events
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Badge className="mb-3 border-0 bg-emerald-50 text-[#228B45] hover:bg-emerald-50 dark:bg-emerald-950/40 dark:text-[#22A052]">
                <Plus className="mr-1 size-3" />
                Create Event
              </Badge>

              <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] dark:text-[#F9FAFB] sm:text-4xl">
                Bring Your Community Together
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#6B7280] dark:text-[#9CA3AF]">
                Create an event, invite people, and make a positive impact in
                your community.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          {/* Event Information */}
          <Card className="rounded-2xl border-[#E5E7EB] bg-[#F9FAFB] shadow-sm dark:border-[#374151] dark:bg-[#1F2937]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                  <CalendarDays className="size-5" />
                </div>

                <div>
                  <CardTitle className="text-xl text-[#111827] dark:text-[#F9FAFB]">
                    Event Information
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Add the basic details of your event.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Event Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g. Green Earth Tree Plantation"
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  required
                  minLength={5}
                  maxLength={100}
                  className="h-12 bg-white dark:bg-[#111827]"
                />
              </div>

              {/* Category and Date */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Event Category *</Label>

                  <Select
                    value={form.category}
                    onValueChange={(value) => {
                      if (value !== null) {
                        updateField("category", value);
                      }
                    }}
                  >
                    <SelectTrigger className="h-12 bg-white dark:bg-[#111827]">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>

                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Event Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    min={todayDate || undefined}
                    value={form.date}
                    onChange={(e) => updateField("date", e.target.value)}
                    required
                    className="h-12 bg-white dark:bg-[#111827]"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Event Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your event, its purpose, and how people can participate..."
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  required
                  minLength={20}
                  maxLength={1500}
                  rows={5}
                  className="resize-none bg-white leading-7 dark:bg-[#111827]"
                />
                <p className="text-right text-xs text-muted-foreground">
                  {form.description.length}/1500
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Location and Capacity */}
          <Card className="rounded-2xl border-[#E5E7EB] bg-[#F9FAFB] shadow-sm dark:border-[#374151] dark:bg-[#1F2937]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                  <MapPin className="size-5" />
                </div>

                <div>
                  <CardTitle className="text-xl text-[#111827] dark:text-[#F9FAFB]">
                    Location & Capacity
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Where will your event take place?
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="location">Event Location *</Label>
                <Input
                  id="location"
                  placeholder="e.g. Dhanmondi, Dhaka"
                  value={form.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  required
                  className="h-12 bg-white dark:bg-[#111827]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxParticipants">Maximum Participants *</Label>
                <Input
                  id="maxParticipants"
                  type="number"
                  min="1"
                  placeholder="e.g. 100"
                  value={form.maxParticipants}
                  onChange={(e) =>
                    updateField("maxParticipants", e.target.value)
                  }
                  required
                  className="h-12 bg-white dark:bg-[#111827]"
                />
                <p className="text-xs text-muted-foreground">
                  Maximum number of people who can join.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Event Image */}
          <Card className="rounded-2xl border-[#E5E7EB] bg-[#F9FAFB] shadow-sm dark:border-[#374151] dark:bg-[#1F2937]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                  <ImagePlus className="size-5" />
                </div>

                <div>
                  <CardTitle className="text-xl text-[#111827] dark:text-[#F9FAFB]">
                    Event Cover Image
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Add an image URL to represent your event.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="image">Image URL *</Label>
                <Input
                  id="image"
                  type="url"
                  placeholder="https://example.com/event-image.jpg"
                  value={form.image}
                  onChange={(e) => updateField("image", e.target.value)}
                  required
                  className="h-12 bg-white dark:bg-[#111827]"
                />
              </div>

              {form.image && (
                <div className="relative aspect-[16/7] overflow-hidden rounded-xl border border-[#E5E7EB] dark:border-[#374151]">
                  <Image
                    src={form.image}
                    alt="Event preview"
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

          {/* Feedback */}
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
              {error}
            </div>
          )}

          {message && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400">
              <CheckCircle2 className="size-5 shrink-0" />
              {message}
            </div>
          )}

          {/* Submit */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Link
              href="/upcoming-events"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-input bg-background px-7 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Cancel
            </Link>

            <Button
              type="submit"
              disabled={loading}
              className="h-12 rounded-xl bg-[#228B45] px-8 font-bold text-white hover:bg-[#176b34] dark:bg-[#22A052] dark:hover:bg-green-600"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Creating Event...
                </>
              ) : (
                <>
                  <Plus className="mr-2 size-4" />
                  Create Event
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
