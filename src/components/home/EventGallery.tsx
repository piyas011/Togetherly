import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { events } from "@/data/events";

export default function EventGallery() {
  const galleryEvents = [...events]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  return (
    <section className="bg-background py-10 md:py-15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.16em] text-[#228B45] dark:text-[#22A052]">
              Our Moments
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Explore Our Event Gallery
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
              Take a look at the moments, memories, and experiences that bring
              our community together.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#228B45] transition-colors hover:text-[#176b34] dark:text-[#22A052]"
          >
            Explore Events
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {galleryEvents.map((event) => (
            <Link
              key={event.id}
              href={`/events/${event.id}`}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-800">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" />

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#228B45] shadow-sm">
                  {event.category}
                </span>

                <div className="absolute bottom-4 right-4 flex size-10 translate-y-3 items-center justify-center rounded-full bg-white text-[#228B45] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="line-clamp-1 text-lg font-bold text-foreground transition-colors group-hover:text-[#228B45] dark:group-hover:text-[#22A052]">
                  {event.title}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin
                    size={16}
                    className="shrink-0 text-[#228B45] dark:text-[#22A052]"
                  />
                  <span className="truncate">{event.location}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {galleryEvents.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">
            No events available in the gallery yet.
          </p>
        )}
      </div>
    </section>
  );
}
