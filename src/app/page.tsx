import EventGallery from "@/components/home/EventGallery";
import Hero from "@/components/home/Hero";
import Newsletter from "@/components/home/NewsLetter";
import ResentEven from "@/components/home/RecentEvents";

export default function Home() {
  return (
    <div>
      <Hero />
      <ResentEven />
      <EventGallery />
      <Newsletter />
    </div>
  );
}
