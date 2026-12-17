"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  Loader2,
  MapPin,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";
import type { Event } from "../../../types/type";

export default function ManageEventsList({ events }: { events: Event[] }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const deleteEvent = async (event: Event) => {
    if (
      !window.confirm(`Delete “${event.title}”? This action cannot be undone.`)
    )
      return;
    setError("");
    setDeletingId(event._id);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events/${event._id}`,
        { method: "DELETE" },
      );
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(
          result.message || result.error || "Could not delete this event.",
        );
      }
      router.refresh();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete this event.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (events.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
        <CalendarDays
          className="mx-auto mb-4 size-10 text-emerald-600"
          aria-hidden="true"
        />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          No events to manage yet
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Events you create will appear here.
        </p>
        <Link
          href="/create-event"
          className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-emerald-700 px-5 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
        >
          Create an event
        </Link>
      </div>
    );
  }

  return (
    <>
      {error && (
        <p
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        >
          {error}
        </p>
      )}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {events.map((event) => {
          const date = new Date(`${event.date}T00:00:00Z`);
          const formattedDate = Number.isNaN(date.getTime())
            ? event.date
            : date.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              });
          return (
            <article
              key={event._id}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <Link
                href={`/upcoming-events/${event._id}`}
                aria-label={`View details for ${event.title}`}
                className="relative block h-52 overflow-hidden bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600 dark:bg-gray-800"
              >
                {event.image ? (
                  <Image
                    src={event.image}
                    alt=""
                    width={900}
                    height={600}
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-emerald-700">
                    <CalendarDays size={40} aria-hidden="true" />
                  </div>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-sm dark:bg-gray-950/90 dark:text-emerald-300">
                  {event.category}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  <CalendarDays size={16} aria-hidden="true" />
                  <time dateTime={event.date}>{formattedDate}</time>
                </div>
                <h2 className="line-clamp-2 text-xl font-bold text-gray-900 dark:text-white">
                  {event.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {event.description}
                </p>
                <div className="mt-auto space-y-2 pt-5 text-sm text-gray-500 dark:text-gray-400">
                  <p className="flex items-center gap-2">
                    <MapPin
                      size={16}
                      className="shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span className="truncate">{event.location}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Users
                      size={16}
                      className="shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    {event.participants ?? 0} / {event.maxParticipants}{" "}
                    participants
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-gray-100 p-4 dark:border-gray-800">
                <Link
                  href={`/upcoming-events/${event._id}`}
                  className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg px-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:text-emerald-300 dark:hover:bg-emerald-950/50"
                >
                  <span>Details</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href={`/edit-event/${event._id}`}
                  className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg px-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  <Pencil size={15} aria-hidden="true" />
                  <span>Edit</span>
                </Link>
                <button
                  type="button"
                  disabled={deletingId === event._id}
                  onClick={() => deleteEvent(event)}
                  className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg px-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:text-red-400 dark:hover:bg-red-950/40"
                >
                  <span>
                    {deletingId === event._id ? (
                      <Loader2
                        className="size-4 animate-spin"
                        aria-label="Deleting"
                      />
                    ) : (
                      <Trash2 size={15} aria-hidden="true" />
                    )}
                  </span>
                  <span>Delete</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
