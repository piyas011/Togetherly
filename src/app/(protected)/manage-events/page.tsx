import { Suspense } from "react";
import { CalendarDays } from "lucide-react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import type { Event } from "../../../../types/type";
import ManageEventsList from "@/components/events/ManageEventsList";

const ManageEventContent = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user.id;

  let events: Event[] = [];
  if (userId) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/my-events/${userId}`,
        { cache: "no-store" },
      );
      if (res.ok) {
        const data: unknown = await res.json();
        if (Array.isArray(data)) events = data as Event[];
      }
    } catch {
      events = [];
    }
  }

  return (
    <main className="min-h-screen bg-gray-50/70 py-10 dark:bg-gray-950 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              <CalendarDays size={16} aria-hidden="true" /> Your events
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Manage Events
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Keep your community events up to date.
            </p>
          </div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {events.length} {events.length === 1 ? "event" : "events"}
          </p>
        </div>
        <ManageEventsList events={events} />
      </div>
    </main>
  );
};

const ManageEventPage = () => (
  <Suspense fallback={<main className="min-h-screen py-16 text-center text-gray-500">Loading your events...</main>}>
    <ManageEventContent />
  </Suspense>
);

export default ManageEventPage;
