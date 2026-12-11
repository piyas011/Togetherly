import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { events, getOrganizerById } from "@/data/events";

export function generateStaticParams() {
  return [...new Set(events.map((event) => event.organizerId))].map((id) => ({ id }));
}

export default async function OrganizerProfilePage({
  params,
}: PageProps<"/users/[id]">) {
  const { id } = await params;
  const organizer = getOrganizerById(id);

  if (!organizer) notFound();

  return (
    <section className="min-h-[60vh] bg-gray-50 px-4 py-10 dark:bg-[#111827] sm:px-6 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-[#228B45] transition-colors hover:text-[#176b34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:text-[#22A052] dark:hover:text-green-300"
        >
          <ArrowLeft aria-hidden="true" size={17} />
          Back to Togetherly
        </Link>

        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-[#1F2937] sm:p-9">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <Image
              src={organizer.avatar}
              alt=""
              width={112}
              height={112}
              unoptimized
              className="size-24 rounded-full object-cover ring-4 ring-emerald-50 dark:ring-gray-600"
            />
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#228B45] dark:text-[#22A052]">
                Togetherly Organizer
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
                {organizer.name}
              </h1>
              <p className="mt-1 text-base text-gray-600 dark:text-gray-300">
                {organizer.role}
              </p>
            </div>
          </div>

          <div className="mt-9 border-t border-gray-100 pt-7 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Events organized
            </h2>
            <ul className="mt-4 space-y-3">
              {organizer.events.map((event) => {
                const eventDate = new Date(`${event.date}T00:00:00Z`).toLocaleDateString(
                  "en-GB",
                  { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" },
                );

                return (
                  <li key={event.id}>
                    <Link
                      href={`/events/${event.id}`}
                      className="flex flex-col gap-2 rounded-2xl border border-gray-200 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:border-gray-700 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/20 dark:focus-visible:ring-[#22A052] sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="font-semibold text-gray-900 dark:text-gray-100">
                        {event.title}
                      </span>
                      <span className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays aria-hidden="true" size={15} />
                          {eventDate}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin aria-hidden="true" size={15} />
                          {event.location}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
