import { Suspense } from "react";
import { notFound } from "next/navigation";
import EditEventForm from "@/components/events/EditEventForm";
import type { Event } from "../../../../../types/type";

async function EditEventContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let event: Event;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/events/${id}`,
      { cache: "no-store" },
    );
    if (!response.ok) notFound();
    event = (await response.json()) as Event;
  } catch {
    notFound();
  }

  return <EditEventForm event={event} />;
}

export default function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen py-16 text-center text-muted-foreground">Loading event...</main>}>
      <EditEventContent params={params} />
    </Suspense>
  );
}
