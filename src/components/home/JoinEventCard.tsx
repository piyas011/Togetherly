"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Loader2, Users } from "lucide-react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type Props = {
  eventId: number;
  participants: number;
  maxParticipants: number;
};

const AVATARS = [12, 33, 5, 68];

function subscribeToJoinedEvent(storageKey: string, onChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === storageKey) onChange();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener("joined-event-change", onChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("joined-event-change", onChange);
  };
}

function getJoinedEventSnapshot(storageKey: string) {
  try {
    return localStorage.getItem(storageKey) === "1";
  } catch {
    return false;
  }
}

export default function JoinEventCard({
  eventId,
  participants,
  maxParticipants,
}: Props) {
  const storageKey = `joined-event-${eventId}`;
  const joined = useSyncExternalStore(
    (onChange) => subscribeToJoinedEvent(storageKey, onChange),
    () => getJoinedEventSnapshot(storageKey),
    () => false,
  );
  const [pending, setPending] = useState(false);

  const count = participants + (joined ? 1 : 0);
  const seatsLeft = Math.max(maxParticipants - count, 0);
  const isFull = count >= maxParticipants && !joined;
  const percent = Math.min(Math.round((count / maxParticipants) * 100), 100);

  async function handleClick() {
    if (pending || isFull) return;
    setPending(true);

    // TODO: replace with your real API call, e.g.
    // await fetch(`/api/events/${eventId}/join`, { method: joined ? "DELETE" : "POST" });
    await new Promise((resolve) => setTimeout(resolve, 400));

    const next = !joined;
    try {
      if (next) localStorage.setItem(storageKey, "1");
      else localStorage.removeItem(storageKey);
    } catch {}
    window.dispatchEvent(new Event("joined-event-change"));
    setPending(false);

    if (next) toast.success("You've joined this event. See you there!");
    else toast("You've left this event.");
  }

  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-lg shadow-green-900/5">
      <div className="bg-linear-to-br from-[#228B45] to-[#14573F] p-6 text-white">
        <div className="flex items-center gap-2 text-sm font-medium text-white/80">
          <Users aria-hidden="true" size={16} />
          People joining
        </div>

        <p className="mt-2 flex items-baseline gap-2" aria-live="polite">
          <span className="text-5xl font-extrabold tabular-nums">{count}</span>
          <span className="text-base text-white/80">
            of {maxParticipants} joined
          </span>
        </p>

        <Progress
          value={percent}
          aria-label="Participants joined"
          className="h-full rounded-full bg-green-300 transition-all duration-700"
        />
        <p className="mt-2 text-sm text-white/85">
          {isFull ? "No seats left" : `${seatsLeft} seats remaining`}
        </p>
      </div>

      <CardContent className="p-6">
        <div className="mb-5 flex items-center">
          <div className="flex -space-x-3">
            {AVATARS.map((n) => (
              <Avatar key={n} className="size-9 ring-2 ring-card">
                <AvatarImage src={`https://i.pravatar.cc/80?img=${n}`} alt="" />
                <AvatarFallback>?</AvatarFallback>
              </Avatar>
            ))}
            <Avatar className="size-9 ring-2 ring-card">
              <AvatarFallback className="bg-green-100 text-xs font-bold text-[#176b34] dark:bg-green-900/50 dark:text-green-300">
                +{Math.max(count - AVATARS.length, 0)}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <Button
          type="button"
          size="lg"
          onClick={handleClick}
          disabled={isFull || pending}
          variant={joined ? "outline" : "default"}
          className={
            joined
              ? "w-full border-[#228B45] font-bold text-[#228B45] hover:bg-green-50 hover:text-[#176b34] dark:border-[#22A052] dark:text-[#22A052] dark:hover:bg-green-950/40"
              : "w-full bg-[#228B45] font-bold text-white hover:bg-[#176b34] dark:bg-[#22A052] dark:hover:bg-green-600"
          }
        >
          {pending ? (
            <Loader2 aria-hidden="true" className="animate-spin" />
          ) : joined ? (
            <Check aria-hidden="true" />
          ) : null}
          {isFull
            ? "Event Full"
            : joined
              ? "You're in · Leave event"
              : "Join This Event"}
        </Button>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          {joined
            ? "Thanks for joining! See you at the event."
            : "Be part of something meaningful!"}
        </p>
      </CardContent>
    </Card>
  );
}
