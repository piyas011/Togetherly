import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EventCard from "./EventCard";

const RecentEvents = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
    cache: "no-store",
  });
  const events = await res.json();

  // Get today's date
  const today = new Date().toISOString().slice(0, 10);

  // Filter upcoming events and sort by nearest date
  const sortedEvents = [...events]
    .filter((event) => event.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  // Show only the first 3 events
  const recentEvents = sortedEvents.slice(0, 3);

  return (
    <section
      className="bg-background py-16 md:py-24"
      aria-labelledby="recent-events-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.16em] text-[#228B45] dark:text-[#22A052]">
            Togetherly Events
          </span>

          <h2
            id="recent-events-title"
            className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Recent Upcoming Events
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
            Discover meaningful events, connect with passionate people, and
            become part of something bigger.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {recentEvents.map((event, i) => (
            <EventCard key={i} event={event} />
          ))}
        </div>

        {recentEvents.length === 0 && (
          <p className="py-10 text-center text-muted-foreground">
            No upcoming events available.
          </p>
        )}

        <div className="mt-12 flex justify-center">
          <Link
            href="/upcoming-events"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#228B45] px-6 py-3 text-sm font-semibold text-[#228B45] transition-colors hover:bg-[#228B45] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] focus-visible:ring-offset-2 dark:border-[#22A052] dark:text-[#22A052] dark:hover:bg-[#22A052] dark:hover:text-[#111827]"
          >
            View All Events
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RecentEvents;
