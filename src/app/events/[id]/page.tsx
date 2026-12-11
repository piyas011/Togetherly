import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Users } from "lucide-react";

import { events, getEventById } from "@/data/events";
import JoinEventCard from "@/components/home/JoinEventCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function generateStaticParams() {
  return events.map((event) => ({ id: String(event.id) }));
}

export default async function EventDetailsPage({
  params,
}: PageProps<"/events/[id]">) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) notFound();

  const date = new Date(`${event.date}T00:00:00Z`);
  const weekday = date.toLocaleDateString("en-GB", {
    weekday: "long",
    timeZone: "UTC",
  });
  const eventDate = date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  const facts = [
    {
      icon: CalendarDays,
      label: "Date",
      value: eventDate,
      sub: weekday,
      time: event.date,
    },
    {
      icon: MapPin,
      label: "Location",
      value: event.location,
      sub: "In person",
    },
    {
      icon: Users,
      label: "Capacity",
      value: `${event.maxParticipants} people`,
      sub: "Open to everyone",
    },
  ];

  const initials = event.organizer
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <section className="min-h-[60vh] bg-muted/40 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/upcoming-events"
          className="mb-6 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-[#228B45] transition-colors hover:text-[#176b34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:text-[#22A052] dark:hover:text-green-300"
        >
          <ArrowLeft aria-hidden="true" size={17} />
          Back to events
        </Link>

        {/* Hero */}
        <div className="relative h-72 overflow-hidden rounded-3xl bg-muted shadow-xl shadow-black/10 sm:h-96 md:h-[28rem]">
          <Image
            src={event.image}
            alt={event.title}
            fill
            unoptimized
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <Badge className="bg-green-400 px-4 py-1 text-sm font-bold text-gray-900 hover:bg-green-500">
              {event.category}
            </Badge>
            <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {event.title}
            </h1>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
          {/* Main column */}
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {facts.map(({ icon: Icon, label, value, sub, time }) => (
                <Card key={label} className="gap-0 py-0">
                  <CardContent className="p-5">
                    <span className="grid size-10 place-items-center rounded-xl bg-[#228B45]/10 text-[#228B45] dark:text-[#22A052]">
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <p className="mt-4 text-sm text-muted-foreground">
                      {label}
                    </p>
                    {time ? (
                      <time dateTime={time} className="mt-0.5 block font-bold">
                        {value}
                      </time>
                    ) : (
                      <p className="mt-0.5 font-bold">{value}</p>
                    )}
                    <p className="text-sm text-muted-foreground">{sub}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">About this event</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="max-w-prose text-base leading-8 text-muted-foreground">
                  {event.description}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            <JoinEventCard
              eventId={event.id}
              participants={event.participants}
              maxParticipants={event.maxParticipants}
            />

            <Card className="gap-0 py-0">
              <CardContent className="p-5">
                <h2 className="text-sm font-semibold text-muted-foreground">
                  Organized by
                </h2>
                <div className="mt-4 flex items-center gap-3">
                  <Avatar className="size-12 ring-2 ring-[#228B45]/30">
                    <AvatarImage src={event.avatar} alt="" />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate font-bold">{event.organizer}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {event.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </section>
  );
}
