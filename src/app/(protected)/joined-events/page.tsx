"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Loader2, MapPin, Users } from "lucide-react";

type Event = {
  _id: string;
  id?: string;
  title: string;
  description?: string;
  location?: string;
  date?: string;
  image?: string;
  category?: string;
  participants?: number;
  maxParticipants?: number;
};

type Participant = { _id?: string; event: Event };

const JoinedEvents = () => {
  const { data: session, isPending } = useSession();
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(false);
  const [leavingId, setLeavingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchJoinedEvents = useCallback(async () => {
    const userId = session?.user?.id;
    if (!userId) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/joined-events/${userId}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load your joined events.");
      const data: unknown = await response.json();
      if (!Array.isArray(data)) throw new Error("The joined events response was not valid.");
      const records = data as Array<Participant | Event>;
      const normalized = records.map((record) => {
        const participant = "event" in record ? record as Participant : { event: record as Event };
        const event = participant.event;
        if (event && !event._id && event.id) event._id = event.id;
        return participant;
      });
      const unique = new Map<string, Participant>();
      normalized.forEach((record) => {
        if (record.event?._id && !unique.has(record.event._id)) unique.set(record.event._id, record);
      });
      setParticipants([...unique.values()]);
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [session?.user?.id]);

  useEffect(() => {
    if (!isPending && session?.user?.id) void fetchJoinedEvents();
  }, [isPending, session?.user?.id, fetchJoinedEvents]);

  const leaveEvent = async (participant: Participant) => {
    if (!participant._id) {
      setError("This registration is missing its ID, so it cannot be removed.");
      return;
    }
    const eventId = participant.event._id;
    if (!window.confirm(`Leave “${participant.event.title}”?`)) return;
    setLeavingId(eventId);
    setError("");
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/participants/${participant._id}`, { method: "DELETE" });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || result.error || "Could not leave this event.");
      }
      await fetchJoinedEvents();
    } catch (leaveError) {
      setError(leaveError instanceof Error ? leaveError.message : "Could not leave this event.");
    } finally {
      setLeavingId(null);
    }
  };

  if (isPending) return <main className="mx-auto max-w-7xl px-4 py-16 text-center text-gray-500">Loading your account...</main>;
  if (!session?.user?.id) return <main className="mx-auto max-w-7xl px-4 py-16 text-center text-gray-600">Please log in to see your joined events.</main>;

  return (
    <main className="min-h-screen bg-gray-50/70 py-10 dark:bg-gray-950 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Your community calendar</p>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Joined Events</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Events you signed up to take part in.</p>
          </div>
          {!loading && <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{participants.length} {participants.length === 1 ? "event" : "events"}</span>}
        </header>

        {error && <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">{error}</p>}
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-20 text-gray-500"><Loader2 className="size-5 animate-spin" />Loading your events...</div>
        ) : participants.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
            <CalendarDays className="mx-auto mb-4 size-10 text-emerald-700" aria-hidden="true" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">No joined events yet</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Find an event and join in with your community.</p>
            <Link href="/upcoming-events" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-emerald-700 px-5 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2">Explore events</Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {participants.map((participant) => {
              const event = participant.event;
              const parsedDate = event.date ? new Date(`${event.date.slice(0, 10)}T00:00:00Z`) : null;
              const dateLabel = parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "Date to be announced";
              return (
                <article key={event._id} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
                  <Link href={`/upcoming-events/${event._id}`} aria-label={`View details for ${event.title}`} className="relative block h-52 overflow-hidden bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600 dark:bg-gray-800">
                    {event.image ? <Image src={event.image} alt="" width={900} height={600} unoptimized sizes="(max-width: 768px) 100vw, 33vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-emerald-700"><CalendarDays size={40} aria-hidden="true" /></div>}
                    {event.category && <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-sm dark:bg-gray-950/90 dark:text-emerald-300">{event.category}</span>}
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400"><CalendarDays size={16} aria-hidden="true" />{dateLabel}</div>
                    <h2 className="line-clamp-2 text-xl font-bold text-gray-900 dark:text-white">{event.title}</h2>
                    {event.description && <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600 dark:text-gray-400">{event.description}</p>}
                    <div className="mt-auto space-y-2 pt-5 text-sm text-gray-500 dark:text-gray-400">
                      {event.location && <p className="flex items-center gap-2"><MapPin size={16} className="shrink-0 text-emerald-700" aria-hidden="true" /><span className="truncate">{event.location}</span></p>}
                      {event.maxParticipants != null && <p className="flex items-center gap-2"><Users size={16} className="shrink-0 text-emerald-700" aria-hidden="true" />{event.participants ?? 0} / {event.maxParticipants} participants</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 border-t border-gray-100 p-4 dark:border-gray-800">
                    <Link href={`/upcoming-events/${event._id}`} className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg px-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:text-emerald-300 dark:hover:bg-emerald-950/50">Details <ArrowRight size={15} aria-hidden="true" /></Link>
                    <button type="button" disabled={leavingId === event._id} onClick={() => void leaveEvent(participant)} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:text-red-400 dark:hover:bg-red-950/40">{leavingId === event._id && <Loader2 className="size-4 animate-spin" />}Leave event</button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default JoinedEvents;
