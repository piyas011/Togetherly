"use client";

import { ArrowRight } from "lucide-react";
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
  participants: number;
  maxParticipants: number;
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

const JoinEventButton = ({
  isFull,
  event,
  user,
}: {
  event: Event;
  isFull: boolean;
  user: User;
}) => {
  const router = useRouter();
  const handleJoinEvent = async () => {
    // Update the event's participants count in the database
    try {
      const participants = event.participants + 1;
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events/${event._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ participants }),
        },
      );
      const data = await res.json();
      console.log("Updated event participants:", data);
    } catch (error) {
      console.error("Error updating event participants:", error);
    }
    // Send a POST request to the API to join the event

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/participants`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ user, event }),
        },
      );
      const result = await response.json();
      if (result) {
        router.refresh();
      }
      console.log("Join event response:", result);
    } catch (error) {
      console.error("Error joining event:", error);
    }
  };

  return (
    <Button
      onClick={handleJoinEvent}
      disabled={isFull}
      className="mt-7 h-12 w-full rounded-xl bg-[#228B45] font-bold text-white hover:bg-[#176b34] disabled:bg-gray-400 dark:bg-[#22A052] dark:hover:bg-green-600 cursor-pointer"
    >
      {isFull ? "Event Full" : "Join This Event"}

      {!isFull && <ArrowRight className="ml-2 size-4" />}
    </Button>
  );
};

export default JoinEventButton;
