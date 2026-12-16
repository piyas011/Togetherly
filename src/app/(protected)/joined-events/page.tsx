"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

interface JoinedEvent {
  _id: string;
  user: {
    id: string;
    name: string;
  };
  event: {
    id: string;
    title: string;
    description: string;
    location: string;
    date: string;
    image?: string;
  };
}

const JoinedEvents = () => {
  const { data: session, isPending } = useSession();

  const [events, setEvents] = useState<JoinedEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending || !session?.user?.id) return;

    const fetchJoinedEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `http://localhost:5000/joined-events/${session.user.id}`,
        );

        if (!res.ok) {
          throw new Error("Failed to fetch joined events");
        }

        const data = await res.json();

        setEvents(data);
      } catch (error) {
        console.error(error);
        setError("Something went wrong!");
      } finally {
        setLoading(false);
      }
    };

    fetchJoinedEvents();
  }, [isPending, session?.user?.id]);

  // Session Loading
  if (isPending) {
    return <div className="mt-10 text-center">Loading session...</div>;
  }

  // User Not Logged In
  if (!session?.user?.id) {
    return (
      <div className="mt-10 text-center">
        Please login to see your joined events.
      </div>
    );
  }

  // API Loading
  if (loading) {
    return <div className="mt-10 text-center">Loading events...</div>;
  }

  // API Error
  if (error) {
    return <div className="mt-10 text-center text-red-500">{error}</div>;
  }

  // No Events
  if (events.length === 0) {
    return (
      <div className="mt-10 text-center">
        <h2 className="text-xl font-semibold">No Joined Events Found!</h2>
        <p className="mt-2 text-gray-500">You haven't joined any events yet.</p>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {events.map((item) => (
        <div key={item._id} className="rounded-xl border p-5 shadow-sm">
          <h2 className="text-xl font-semibold">{item.event.title}</h2>

          <p className="mt-2 text-sm text-gray-500">{item.event.description}</p>

          <p className="mt-3 text-sm">Location: {item.event.location}</p>

          <p className="mt-1 text-sm">Date: {item.event.date}</p>
        </div>
      ))}
    </div>
  );
};

export default JoinedEvents;
