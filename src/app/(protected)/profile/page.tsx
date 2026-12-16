"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  LoaderCircle,
  MapPin,
  Pencil,
  Plus,
  Share2,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import type { Event } from "../../../../types/type";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Tab = "Overview" | "Joined events" | "Created events";
const tabs: Tab[] = ["Overview", "Joined events", "Created events"];
const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function initials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "T"
  );
}

function eventDate(value: string) {
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? "Date to be announced"
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });
}

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [events, setEvents] = useState<Event[]>([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState(false);
  const [tab, setTab] = useState<Tab>("Overview");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`${apiBase}/events`, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load events");
        return response.json() as Promise<Event[]>;
      })
      .then((data) => {
        if (active) setEvents(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setEventsError(true);
      })
      .finally(() => {
        if (active) setEventsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const createdEvents = useMemo(
    () =>
      events
        .filter((event) => String(event.organizerId) === String(user?.id))
        .sort((a, b) => a.date.localeCompare(b.date)),
    [events, user?.id],
  );

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }
    if (image && !/^https?:\/\//i.test(image)) {
      toast.error("Enter a valid image URL.");
      return;
    }
    setSaving(true);
    try {
      const result = await authClient.updateUser({
        name: name.trim(),
        image: image.trim() || null,
      });
      if (result.error)
        throw new Error(
          result.error.message || "Could not update your profile.",
        );
      toast.success("Profile updated.");
      setEditing(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not update your profile.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function shareProfile() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Profile link copied.");
    } catch {
      toast.error("Could not copy the profile link.");
    }
  }

  if (isPending)
    return (
      <main className="min-h-[65vh] bg-gray-50 px-4 py-10 dark:bg-[#111827]">
        <div className="mx-auto max-w-4xl animate-pulse space-y-4">
          <div className="h-44 rounded-2xl bg-gray-200 dark:bg-gray-800" />
          <div className="h-48 rounded-2xl bg-gray-200 dark:bg-gray-800" />
        </div>
      </main>
    );
  if (!user)
    return (
      <main className="grid min-h-[60vh] place-items-center bg-gray-50 px-4 dark:bg-[#111827]">
        <div className="text-center">
          <h1 className="text-xl font-bold">Sign in to view your profile</h1>
          <Button
            render={<Link href="/login" />}
            className="mt-4 bg-[#228B45] text-white"
          >
            Sign in
          </Button>
        </div>
      </main>
    );

  const cards = (list: Event[]) => (
    <div className="grid gap-4 sm:grid-cols-2">
      {list.map((event) => (
        <article
          key={event._id}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-[#1F2937]"
        >
          <Link
            href={`/upcoming-events/${event._id}`}
            className="flex min-h-28 items-center gap-4 p-4"
          >
            <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-emerald-50 dark:bg-emerald-950">
              {event.image && (
                <Image
                  src={event.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="80px"
                  className="object-cover"
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#228B45] dark:text-green-400">
                {event.category} · {eventDate(event.date)}
              </p>
              <h3 className="mt-1 truncate font-semibold text-gray-900 dark:text-white">
                {event.title}
              </h3>
              <p className="mt-1 flex items-center gap-1 truncate text-sm text-gray-500 dark:text-gray-400">
                <MapPin className="size-3.5 shrink-0" />
                {event.location || "Location not set"}
              </p>
            </div>
            <ArrowRight className="ml-auto size-4 shrink-0 text-gray-400" />
          </Link>
        </article>
      ))}
    </div>
  );

  function eventSection(list: Event[], title: string) {
    if (eventsLoading)
      return <p className="py-8 text-sm text-gray-500">Loading events…</p>;
    if (eventsError)
      return (
        <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-300">
          Events could not be loaded. Please try again later.
        </p>
      );
    if (list.length) return cards(list);
    return (
      <div className="rounded-xl border border-dashed border-gray-300 px-5 py-10 text-center dark:border-gray-700">
        <p className="font-semibold">No {title.toLowerCase()} yet</p>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Events will appear here when they’re available.
        </p>
        {title === "Created events" && (
          <Button
            render={<Link href="/create-event" />}
            variant="outline"
            className="mt-4"
          >
            Create an event
          </Button>
        )}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-14 dark:bg-[#111827]">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
          <Link href="/" className="hover:text-[#228B45]">
            Home
          </Link>{" "}
          / Profile
        </p>
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-[#1F2937]">
          <div className="h-28 bg-gradient-to-r from-emerald-800 to-green-500" />
          <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-7">
            <div className="-mt-10 flex items-end gap-4">
              <Avatar className="size-20 border-4 border-white bg-white dark:border-[#1F2937]">
                <AvatarImage src={user.image || ""} alt={user.name} />
                <AvatarFallback className="bg-emerald-100 text-xl font-bold text-[#228B45] dark:bg-emerald-950 dark:text-green-400">
                  {initials(user.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 pb-1">
                <h1 className="truncate text-2xl font-bold text-gray-900 dark:text-white">
                  {user.name}
                </h1>
                <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                  {user.email}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={shareProfile}
                variant="outline"
                className="rounded-lg"
              >
                <Share2 className="mr-2 size-4" />
                Share
              </Button>
              <Button
                onClick={() => {
                  setName(user.name || "");
                  setImage(user.image || "");
                  setEditing(true);
                }}
                className="rounded-lg bg-[#228B45] text-white hover:bg-green-800"
              >
                <Pencil className="mr-2 size-4" />
                Edit profile
              </Button>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-[#1F2937]">
          <nav
            aria-label="Profile sections"
            className="flex gap-1 overflow-x-auto border-b border-gray-200 px-3 dark:border-gray-700"
          >
            {tabs.map((item) => (
              <button
                key={item}
                onClick={() => setTab(item)}
                aria-current={tab === item ? "page" : undefined}
                className={`shrink-0 border-b-2 px-4 py-3 text-sm font-medium ${tab === item ? "border-[#228B45] text-[#228B45] dark:border-green-400 dark:text-green-400" : "border-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"}`}
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="p-5 sm:p-7">
            {tab === "Overview" ? (
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-bold">About</h2>
                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                    A Togetherly community member. Small Acts. Greater Impact.
                  </p>
                </div>
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <CalendarDays className="size-4 text-[#228B45] dark:text-green-400" />
                    <h2 className="text-lg font-bold">Events you created</h2>
                  </div>
                  {eventSection(createdEvents.slice(0, 2), "Created events")}
                </div>
              </div>
            ) : tab === "Joined events" ? (
              <div>
                {event ? (
                  <>helo</>
                ) : (
                  <>
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <h2 className="text-lg font-bold">Joined events</h2>

                        <Link
                          href="/upcoming-events"
                          className="inline-flex items-center gap-2 rounded-lg border border-[#228B45] px-4 py-2 text-sm font-medium text-[#228B45] transition-colors hover:bg-[#228B45] hover:text-white dark:border-[#22A052] dark:text-[#22A052] dark:hover:bg-[#22A052] dark:hover:text-white"
                        >
                          Explore Events
                          <ArrowRight size={17} />
                        </Link>
                      </div>
                      <div className="rounded-xl border border-dashed border-gray-300 px-5 py-10 text-center dark:border-gray-700">
                        <Users className="mx-auto size-6 text-gray-400" />
                        <p className="mt-3 font-semibold">
                          Joined events aren’t available yet
                        </p>
                        <p className="mx-auto mt-1 max-w-md text-sm text-gray-500 dark:text-gray-400">
                          This app does not currently provide an endpoint for
                          your participation history.
                        </p>
                        <Button
                          render={<Link href="/upcoming-events" />}
                          variant="outline"
                          className="mt-4"
                        >
                          Browse events
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-lg font-bold">Events you created</h2>

                  <Link
                    href="/create-event"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#228B45] px-4 py-2 text-sm font-medium text-[#228B45] transition-colors hover:bg-[#228B45] hover:text-white dark:border-[#22A052] dark:text-[#22A052] dark:hover:bg-[#22A052] dark:hover:text-white"
                  >
                    <Plus size={17} />
                    Create Event
                  </Link>
                </div>

                {eventSection(createdEvents, "Created events")}
              </div>
            )}
          </div>
        </section>
      </div>

      {editing && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving)
              setEditing(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-profile-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-[#1F2937]"
          >
            <h2 id="edit-profile-title" className="text-xl font-bold">
              Edit profile
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Change your name or profile picture.
            </p>
            <form onSubmit={saveProfile} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="profile-name">Full name</Label>
                <Input
                  id="profile-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  minLength={2}
                  maxLength={80}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile-image">Profile picture URL</Label>
                <Input
                  id="profile-image"
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  value={image}
                  onChange={(event) => setImage(event.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={saving}
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={saving}
                  className="bg-[#228B45] text-white hover:bg-green-800"
                >
                  {saving ? (
                    <>
                      <LoaderCircle className="mr-2 size-4 animate-spin" />
                      Saving
                    </>
                  ) : (
                    "Save"
                  )}
                </Button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
