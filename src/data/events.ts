export type Event = {
  id: number;
  category: string;
  date: string;
  title: string;
  description: string;
  image: string;
  organizerId: string;
  organizer: string;
  role: string;
  avatar: string;
  location: string;

  // Participant Information
  participants: number;
  maxParticipants: number;
};

export const events: Event[] = [
  {
    id: 1,
    category: "Community",
    date: "2026-12-30",
    title: "Community Food Distribution",
    description:
      "Join us to distribute food packages among underprivileged families in our community. Join us to distribute food packages among underprivileged families in our community. Join us to distribute  ity. Join us to distribute food packages among underprivileged families in our community. Join us to distribute food packages among underprivileged families in our community. Join us to distribute food packages among underprivileged families in our community.",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900",
    organizerId: "sarah-johnson",
    organizer: "Sarah Johnson",
    role: "Community Organizer",
    avatar: "https://i.pravatar.cc/100?img=47",
    location: "Dhaka, Bangladesh",
    participants: 45,
    maxParticipants: 100,
  },
  {
    id: 2,
    category: "Environment",
    date: "2026-12-22",
    title: "Green Earth Tree Plantation",
    description:
      "Be part of our green initiative. Help us plant trees and create a cleaner, healthier environment for future generations.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900",
    organizerId: "ahmed-rahman",
    organizer: "Ahmed Rahman",
    role: "Environmental Activist",
    avatar: "https://i.pravatar.cc/100?img=12",
    location: "Dhanmondi, Dhaka",
    participants: 32,
    maxParticipants: 75,
  },
  {
    id: 3,
    category: "Donation",
    date: "2026-12-25",
    title: "Winter Clothes for Everyone",
    description:
      "Help poor and homeless people stay warm this winter by distributing blankets, sweaters, and warm clothes.",
    image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=900",
    organizerId: "fatima-akther",
    organizer: "Fatima Akther",
    role: "Volunteer Coordinator",
    avatar: "https://i.pravatar.cc/100?img=44",
    location: "Mirpur 10, Dhaka",
    participants: 68,
    maxParticipants: 120,
  },
  {
    id: 4,
    category: "Donation",
    date: "2026-12-25",
    title: "Winter Clothes for Everyone",
    description:
      "Help poor and homeless people stay warm this winter by distributing blankets, sweaters, and warm clothes.",
    image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=900",
    organizerId: "fatima-akther",
    organizer: "Fatima Akther",
    role: "Volunteer Coordinator",
    avatar: "https://i.pravatar.cc/100?img=44",
    location: "Mirpur 10, Dhaka",
    participants: 68,
    maxParticipants: 120,
  },
  {
    id: 5,
    category: "Donation",
    date: "2026-12-25",
    title: "Winter Clothes for Everyone",
    description:
      "Help poor and homeless people stay warm this winter by distributing blankets, sweaters, and warm clothes.",
    image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=900",
    organizerId: "fatima-akther",
    organizer: "Fatima Akther",
    role: "Volunteer Coordinator",
    avatar: "https://i.pravatar.cc/100?img=44",
    location: "Mirpur 10, Dhaka",
    participants: 68,
    maxParticipants: 120,
  },
  {
    id: 6,
    category: "Donation",
    date: "2025-12-25",
    title: "Winter Clothes for Everyone",
    description:
      "Help poor and homeless people stay warm this winter by distributing blankets, sweaters, and warm clothes.",
    image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=900",
    organizerId: "fatima-akther",
    organizer: "Fatima Akther",
    role: "Volunteer Coordinator",
    avatar: "https://i.pravatar.cc/100?img=44",
    location: "Mirpur 10, Dhaka",
    participants: 68,
    maxParticipants: 120,
  },
  {
    id: 7,
    category: "Donation",
    date: "2026-11-25",
    title: "Winter Clothes for Everyone",
    description:
      "Help poor and homeless people stay warm this winter by distributing blankets, sweaters, and warm clothes.",
    image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=900",
    organizerId: "fatima-akther",
    organizer: "Fatima Akther",
    role: "Volunteer Coordinator",
    avatar: "https://i.pravatar.cc/100?img=44",
    location: "Mirpur 10, Dhaka",
    participants: 68,
    maxParticipants: 120,
  },
];

export function getEventById(id: string) {
  return events.find((event) => String(event.id) === id);
}

export function getOrganizerById(id: string) {
  const organizedEvents = events.filter((event) => event.organizerId === id);
  if (!organizedEvents.length) return undefined;

  const { organizerId, organizer, role, avatar } = organizedEvents[0];
  return {
    id: organizerId,
    name: organizer,
    role,
    avatar,
    events: organizedEvents,
  };
}
