"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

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
interface User {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  emailVerified: boolean;
  name: string;
  image?: string | null | undefined;
}
type Registration = { event?: { _id?: string; id?: string } | string };

const JoinEventButton = ({ isFull, event, user }: { event: Event; isFull: boolean; user: User }) => {
  const router = useRouter();
  const [joined, setJoined] = useState(false);
  const [checking, setChecking] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const checkRegistration = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/joined-events/${user.id}`, { cache: "no-store" });
        if (!response.ok) throw new Error("Could not check your registration.");
        const registrations: unknown = await response.json();
        const isAlreadyJoined = Array.isArray(registrations) && registrations.some((record: Registration) => {
          const registeredEventId = typeof record.event === "string" ? record.event : record.event?._id ?? record.event?.id;
          return registeredEventId === event._id;
        });
        if (active) setJoined(isAlreadyJoined);
      } catch (checkError) {
        if (active) setError(checkError instanceof Error ? checkError.message : "Could not check your registration.");
      } finally {
        if (active) setChecking(false);
      }
    };
    void checkRegistration();
    return () => { active = false; };
  }, [event._id, user.id]);

  const handleJoinEvent = async () => {
    if (joining || joined || isFull) return;
    setJoining(true);
    setError("");
    try {
      // Check again immediately before creating the registration to avoid duplicate clicks or stale page state.
      const joinedResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/joined-events/${user.id}`, { cache: "no-store" });
      if (!joinedResponse.ok) throw new Error("Could not verify your registration. Please try again.");
      const registrations: unknown = await joinedResponse.json();
      const alreadyJoined = Array.isArray(registrations) && registrations.some((record: Registration) => {
        const registeredEventId = typeof record.event === "string" ? record.event : record.event?._id ?? record.event?.id;
        return registeredEventId === event._id;
      });
      if (alreadyJoined) {
        setJoined(true);
        return;
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/participants`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, event }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || result.error || "Could not join this event.");
      }

      setJoined(true);
      // Keep the event's displayed total in sync after the registration succeeds.
      const countResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${event._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ participants: Number(event.participants) + 1 }),
      });
      if (!countResponse.ok) setError("You joined successfully, but the participant total could not be refreshed.");
      router.refresh();
    } catch (joinError) {
      setError(joinError instanceof Error ? joinError.message : "Could not join this event.");
    } finally {
      setJoining(false);
    }
  };

  return (
    <div>
      {error && <p role="alert" className="mb-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
      <Button
        onClick={handleJoinEvent}
        disabled={checking || joining || joined || isFull}
        className="mt-7 h-12 w-full cursor-pointer rounded-xl bg-[#228B45] font-bold text-white hover:bg-[#176b34] disabled:cursor-not-allowed disabled:bg-gray-400 dark:bg-[#22A052] dark:hover:bg-green-600"
      >
        {checking || joining ? <Loader2 className="mr-2 size-4 animate-spin" /> : joined ? <CheckCircle2 className="mr-2 size-4" /> : null}
        {checking ? "Checking registration..." : joining ? "Joining..." : joined ? "Already Joined" : isFull ? "Event Full" : "Join This Event"}
        {!checking && !joining && !joined && !isFull && <ArrowRight className="ml-2 size-4" />}
      </Button>
    </div>
  );
};

export default JoinEventButton;
