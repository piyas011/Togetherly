import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Event } from "../../../types/type";

interface eventProps {
  event: Event;
}

export default function EventCard({ event }: eventProps) {
  const eventDate = new Date(`${event.date}T00:00:00Z`).toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    },
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none dark:border-gray-700 dark:bg-[#1F2937] dark:hover:border-emerald-800">
      <Link
        href={`/upcoming-events/${event._id}`}
        aria-label={`View details for ${event.title}`}
        className="flex flex-1 flex-col rounded-t-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#228B45] dark:focus-visible:ring-[#22A052]"
      >
        <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-gray-800">
          <Image
            src={event.image}
            alt=""
            width={900}
            height={600}
            unoptimized
            sizes="(max-width: 768px) 100vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
          />
          <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-xs font-bold text-[#228B45] shadow-sm backdrop-blur dark:border-gray-600 dark:bg-[#111827]/90 dark:text-[#22A052]">
            {event.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 pb-4 sm:p-6 sm:pb-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#228B45] dark:text-[#22A052]">
            <CalendarDays aria-hidden="true" size={16} />
            <time dateTime={event.date}>{eventDate}</time>
          </div>

          <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-snug text-gray-900 transition-colors group-hover:text-[#228B45] dark:text-gray-50 dark:group-hover:text-[#22A052]">
            {event.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
            {event.description}
          </p>

          <div className="mt-auto flex items-center gap-2 pt-4 text-sm text-gray-500 dark:text-gray-400">
            <MapPin
              aria-hidden="true"
              size={15}
              className="shrink-0 text-[#228B45] dark:text-[#22A052]"
            />
            <span className="truncate">{event.location}</span>
          </div>
        </div>
      </Link>

      <div className="flex items-center justify-between gap-3 border-t border-gray-100 p-5 pt-4 dark:border-gray-700 sm:px-6">
        <Link
          href={`/users/${event.organizerId}`}
          aria-label={`View ${event.organizer}'s profile`}
          className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:focus-visible:ring-[#22A052]"
        >
          <Image
            src={event.avatar}
            alt=""
            width={100}
            height={100}
            unoptimized
            className="size-10 shrink-0 rounded-full object-cover ring-2 ring-emerald-50 dark:ring-gray-600"
          />
          <span className="min-w-0 text-left">
            <span className="block truncate text-sm font-semibold text-gray-900 transition-colors hover:text-[#228B45] dark:text-gray-100 dark:hover:text-[#22A052]">
              {event.organizer}
            </span>
            <span className="block truncate text-xs text-gray-500 dark:text-gray-400">
              {event.role}
            </span>
          </span>
        </Link>

        <Link
          href={`upcoming-events/${event._id}`}
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-[#228B45] transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:text-[#22A052] dark:hover:bg-emerald-950/50 dark:focus-visible:ring-[#22A052]"
        >
          Details
          <ArrowRight
            aria-hidden="true"
            size={16}
            className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </article>
  );
}
