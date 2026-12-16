import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Share2,
  Sparkles,
  Users,
  UsersRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import JoinEventButton from "@/components/events/JoinEventButton";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

interface EventDetailsParams {
  id: string;
}

interface EventDetailsPageProps {
  params: Promise<EventDetailsParams>;
}

interface Event {
  _id: string;
  image: string;
  title: string;
  category: string;
  location: string;
  date: string;
  description: string;
  organizer: string;
  avatar: string;
  role: string;
  organizerId: string;
  participants: number | string;
  maxParticipants: number | string;
}

export const metadata: Metadata = {
  title: "Event Details",
};

async function EventDetailsContent({ params }: EventDetailsPageProps) {
  const { id }: EventDetailsParams = await params;
  const res: Response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/events/${id}`,
  );
  const event: Event = await res.json();
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;

  const organizerInitials: string = (event.organizer ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .map((name: string) => name[0])
    .join("")
    .toUpperCase();
  const eventDate = new Date(`${event.date.slice(0, 10)}T00:00:00.000Z`);
  const formattedDate = Number.isNaN(eventDate.getTime())
    ? "Date to be announced"
    : eventDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      });
  const participants = Number(event.participants) || 0;
  const maxParticipants = Number(event.maxParticipants) || 0;
  const availableSeats = Math.max(maxParticipants - participants, 0);
  const progress =
    maxParticipants > 0
      ? Math.min((participants / maxParticipants) * 100, 100)
      : 0;
  const isFull = maxParticipants > 0 && participants >= maxParticipants;

  return (
    <main className="min-h-screen bg-gray-50 pb-16 dark:bg-[#111827]">
      {/* Hero Section */}
      <section className="relative">
        <div className="relative h-[320px] overflow-hidden sm:h-[420px] lg:h-[500px]">
          <Image
            src={event.image}
            alt={event.title}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

          <div className="absolute inset-x-0 top-0">
            <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
              <Link
                href="/upcoming-events"
                className="inline-flex h-10 items-center justify-center rounded-md border border-white/30 bg-black/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
              >
                <ArrowLeft className="mr-2 size-4" />
                Back to events
              </Link>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 sm:pb-12 lg:px-8">
              <Badge className="gap-2 border-0 bg-[#228B45] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#228B45]">
                <Sparkles className="size-3.5" />
                {event.category}
              </Badge>

              <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                {event.title}
              </h1>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-white/90">
                <span className="flex items-center gap-2">
                  <CalendarDays size={17} />
                  {formattedDate}
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={17} />
                  {event.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
          {/* Left Content */}
          <div className="space-y-8">
            {/* About Event */}
            <Card className="rounded-3xl border-gray-200 shadow-sm dark:border-gray-700 dark:bg-[#1F2937]">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                    <Heart size={22} />
                  </div>

                  <div>
                    <CardTitle className="text-xl">About This Event</CardTitle>

                    <CardDescription className="mt-1">
                      Learn more about this community initiative
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-base leading-8 text-gray-600 dark:text-gray-300">
                  {event.description}
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-gray-50 p-5 dark:bg-[#111827]">
                    <CalendarDays
                      className="text-[#228B45] dark:text-[#22A052]"
                      size={23}
                    />

                    <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
                      Event Date
                    </h3>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {formattedDate}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-gray-50 p-5 dark:bg-[#111827]">
                    <MapPin
                      className="text-[#228B45] dark:text-[#22A052]"
                      size={23}
                    />

                    <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
                      Event Location
                    </h3>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {event.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Why Join */}
            <Card className="rounded-3xl border-gray-200 shadow-sm dark:border-gray-700 dark:bg-[#1F2937]">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                    <UsersRound size={22} />
                  </div>

                  <div>
                    <CardTitle className="text-xl">
                      Why Join This Event?
                    </CardTitle>

                    <CardDescription className="mt-1">
                      Make a meaningful difference together
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-5">
                  {[
                    "Connect with people who care about the community.",
                    "Contribute your time and skills to a meaningful cause.",
                    "Build new friendships and teamwork experience.",
                    "Be part of positive change in your neighborhood.",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        size={20}
                        className="mt-0.5 shrink-0 text-[#228B45] dark:text-[#22A052]"
                      />

                      <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Organizer */}
            <Card className="rounded-3xl border-gray-200 shadow-sm dark:border-gray-700 dark:bg-[#1F2937]">
              <CardHeader>
                <CardTitle className="text-xl">Event Organizer</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="size-[72px] ring-4 ring-emerald-50 dark:ring-gray-700">
                      <AvatarImage src={event.avatar} alt={event.organizer} />

                      <AvatarFallback>{organizerInitials}</AvatarFallback>
                    </Avatar>

                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {event.organizer}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {event.role}
                      </p>

                      <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#228B45] dark:text-[#22A052]">
                        <CheckCircle2 size={14} />
                        Event Organizer
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/users/${event.organizerId}`}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-[#1F2937] dark:text-white dark:hover:bg-gray-700"
                  >
                    View Profile
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-8">
            {/* Join Card */}
            <Card className="overflow-hidden rounded-3xl border-gray-200 shadow-sm dark:border-gray-700 dark:bg-[#1F2937]">
              <div className="-mt-5 bg-linear-to-r from-[#228B45] to-emerald-600 p-6 text-white">
                <p className="text-sm font-medium text-white/80">
                  Be part of something meaningful
                </p>

                <h2 className="mt-2 text-2xl font-extrabold">
                  Join This Event
                </h2>

                <p className="mt-2 text-sm leading-6 text-white/80">
                  Every small contribution can create a big difference.
                </p>
              </div>

              <CardContent className="p-6">
                {/* Participants */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="size-5 text-[#228B45] dark:text-[#22A052]" />

                    <span className="font-bold text-gray-900 dark:text-white">
                      Participants
                    </span>
                  </div>

                  <span className="text-sm font-bold text-[#228B45] dark:text-[#22A052]">
                    {event.participants}/{event.maxParticipants}
                  </span>
                </div>

                {/* Progress */}
                <Progress
                  value={progress}
                  className="mt-4 h-3 bg-gray-100 dark:bg-transparent"
                />

                <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>{Math.round(progress)}% filled</span>
                  <span>{availableSeats} seats remaining</span>
                </div>

                <Separator className="my-6" />

                {/* Event Information */}
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                      <CalendarDays size={19} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Event Date
                      </p>

                      <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                        {formattedDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                      <Clock size={19} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Event Category
                      </p>

                      <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                        {event.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                      <MapPin size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Location
                      </p>

                      <p className="mt-1 truncate text-sm font-semibold text-gray-900 dark:text-white">
                        {event.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Join Button */}
                {user ? (
                  <JoinEventButton isFull={isFull} event={event} user={user} />
                ) : (
                  <Link
                    href="/sign-in"
                    className="mt-6 flex w-full items-center justify-center rounded-md bg-[#228B45] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d763a]"
                  >
                    Sign in to join
                  </Link>
                )}

                <p className="mt-4 text-center text-xs leading-5 text-gray-500 dark:text-gray-400">
                  Join the community and make a positive impact together.
                </p>
              </CardContent>
            </Card>

            {/* Share Card */}
            <Card className="rounded-3xl border-gray-200 shadow-sm dark:border-gray-700 dark:bg-[#1F2937]">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/40 dark:text-[#22A052]">
                    <Share2 size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      Spread the Word
                    </h3>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      Invite your friends to participate.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Together we can make our community stronger. Share this event
                  with others!
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default function EventDetailsPage(props: EventDetailsPageProps) {
  return (
    <Suspense
      fallback={<main className="min-h-screen bg-gray-50 dark:bg-[#111827]" />}
    >
      <EventDetailsContent params={props.params} />
    </Suspense>
  );
}
