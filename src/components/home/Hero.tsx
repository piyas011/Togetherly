import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Heart,
  MapPin,
  PlusCircle,
  Sparkles,
  UsersRound,
} from "lucide-react";

const Hero = () => (
  <section
    aria-labelledby="hero-title"
    className="relative isolate overflow-hidden bg-white dark:bg-[#111827]"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -left-40 top-12 size-96 rounded-full bg-emerald-100/60 blur-3xl dark:bg-emerald-950/30" />
      <div className="absolute -right-36 -top-28 size-120 rounded-full bg-lime-100/60 blur-3xl dark:bg-green-950/30" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-gray-50/80 to-transparent dark:from-gray-900/40" />
    </div>

    <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[min(760px,calc(100svh-4.75rem))] lg:grid-cols-[1.03fr_0.97fr] lg:gap-8 lg:px-10 lg:py-20">
      <div className="relative z-10 mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-3.5 py-2 text-xs font-bold tracking-[0.14em] text-[#228B45] shadow-sm dark:border-emerald-900 dark:bg-[#1F2937]/80 dark:text-[#22A052]">
          <Sparkles aria-hidden="true" size={14} />
          <span>YOUR COMMUNITY STARTS HERE</span>
        </div>

        <h1
          id="hero-title"
          className="text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] text-[#111827] sm:text-5xl md:text-6xl lg:text-[4.25rem] dark:text-gray-50"
        >
          Discover events.
          <span className="mt-1 block text-[#228B45] dark:text-[#22A052]">
            Connect with people.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-8 text-gray-600 sm:text-lg lg:mx-0 dark:text-gray-300">
          Explore the things happening around you, meet people who care about
          the same things, and make room for meaningful moments together.
        </p>

        <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
          {/* Explore Events Button */}
          <Link
            href="/upcoming-events"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#228B45] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1b7137] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] focus-visible:ring-offset-2 dark:bg-[#22A052] dark:hover:bg-[#1c8b46]"
          >
            <CalendarDays size={18} aria-hidden="true" />
            Explore Events
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          {/* Create Event Button */}
          <Link
            href="/create-event"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#228B45] bg-white px-6 py-3 text-sm font-bold text-[#228B45] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0FDF4] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] focus-visible:ring-offset-2 dark:border-[#22A052] dark:bg-[#1F2937] dark:text-[#22A052] dark:hover:bg-[#22A052]/10"
          >
            <PlusCircle size={18} aria-hidden="true" />
            Create an Event
          </Link>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm font-medium text-gray-600 sm:text-base lg:justify-start dark:text-gray-300">
          <span className="inline-flex items-center gap-2">
            <UsersRound
              aria-hidden="true"
              className="text-[#228B45] dark:text-[#22A052]"
              size={18}
            />{" "}
            Find your people
          </span>
          <span className="inline-flex items-center gap-2">
            <Heart
              aria-hidden="true"
              className="text-[#228B45] dark:text-[#22A052]"
              size={18}
            />{" "}
            Share what matters
          </span>
        </div>
      </div>

      <div
        id="community-visual"
        aria-label="Illustration of a community coming together"
        role="img"
        className="relative mx-auto aspect-[0.98] w-full max-w-125 sm:aspect-[1.12] lg:aspect-square"
      >
        <div
          aria-hidden="true"
          className="absolute inset-[7%] rounded-[2.5rem] bg-linear-to-br from-[#228B45] via-emerald-500 to-lime-300 opacity-10 blur-2xl dark:from-[#22A052] dark:via-emerald-900 dark:to-lime-800 dark:opacity-30"
        />
        <div className="absolute inset-[8%] rotate-[-4deg] rounded-[2.5rem] border border-white/80 bg-white/70 shadow-[0_30px_90px_-35px_rgba(34,139,69,0.36)] backdrop-blur-sm dark:border-gray-700/80 dark:bg-[#1F2937]/70" />
        <div className="absolute inset-[12%] overflow-hidden rounded-[2rem] border border-gray-200/80 bg-linear-120-to-br from-[#f9fffb] via-white to-[#f0f9e9] dark:border-gray-700 dark:from-[#1F2937] dark:via-[#1b2735] dark:to-[#17291f]">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40 bg-[radial-gradient(#8eb59a_1px,transparent_1px)] bg-size-[20px_20px] dark:opacity-20"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-emerald-300/70 dark:border-emerald-800"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br from-emerald-100/90 to-lime-100/70 shadow-inner dark:from-emerald-950/80 dark:to-lime-950/40"
          />

          <div className="absolute left-1/2 top-1/2 z-10 flex size-[42%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] border border-white/90 bg-white shadow-[0_18px_45px_-20px_rgba(17,24,39,0.35)] dark:border-gray-600 dark:bg-[#111827]">
            <Image
              src="/images/logo/togetherlyLoge.png"
              alt=""
              width={428}
              height={400}
              className="h-[78%] w-[78%] object-contain"
            />
          </div>

          <div className="absolute left-[7%] top-[13%] flex items-center gap-2.5 rounded-2xl border border-gray-200/80 bg-white/95 px-3.5 py-3 shadow-lg shadow-gray-900/5 dark:border-gray-600 dark:bg-[#1F2937]">
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950 dark:text-[#22A052]">
              <UsersRound aria-hidden="true" size={18} />
            </span>
            <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
              Meet together
            </span>
          </div>

          <div className="absolute bottom-[13%] right-[5%] flex items-center gap-2.5 rounded-2xl border border-gray-200/80 bg-white/95 px-3.5 py-3 shadow-lg shadow-gray-900/5 dark:border-gray-600 dark:bg-[#1F2937]">
            <span className="flex size-9 items-center justify-center rounded-xl bg-lime-50 text-lime-700 dark:bg-lime-950 dark:text-lime-300">
              <Heart aria-hidden="true" size={18} />
            </span>
            <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
              Make a difference
            </span>
          </div>

          <div className="absolute bottom-[9%] left-[12%] flex size-12 items-center justify-center rounded-2xl border border-white bg-white text-[#228B45] shadow-lg shadow-gray-900/5 dark:border-gray-600 dark:bg-[#1F2937] dark:text-[#22A052]">
            <CalendarDays aria-hidden="true" size={20} />
          </div>
          <div className="absolute right-[11%] top-[11%] flex size-12 items-center justify-center rounded-2xl border border-white bg-white text-rose-500 shadow-lg shadow-gray-900/5 dark:border-gray-600 dark:bg-[#1F2937]">
            <MapPin aria-hidden="true" size={20} />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute left-[7%] top-[43%] size-3 rounded-full bg-[#228B45] shadow-[0_0_0_7px_rgba(34,139,69,0.10)] dark:bg-[#22A052]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[7%] right-[27%] size-2.5 rounded-full bg-amber-400 shadow-[0_0_0_7px_rgba(251,191,36,0.12)]"
        />
      </div>
    </div>
  </section>
);

export default Hero;
