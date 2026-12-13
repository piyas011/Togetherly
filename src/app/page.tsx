import { Suspense } from "react";

import EventGallery from "@/components/home/EventGallery";
import Hero from "@/components/home/Hero";
import Newsletter from "@/components/home/NewsLetter";
import ResentEven from "@/components/home/RecentEvents";

export default function Home() {
  return (
    <div>
      <Hero />
      <Suspense fallback={<section className="min-h-80" aria-label="Loading recent events" />}>
        <ResentEven />
      </Suspense>
      <Suspense fallback={<section className="min-h-80" aria-label="Loading event gallery" />}>
        <EventGallery />
      </Suspense>
      <Newsletter />
    </div>
  );
}
