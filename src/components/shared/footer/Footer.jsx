import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Camera,
  Mail,
  MapPin,
  UsersRound,
  X,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Upcoming Events", href: "/upcoming-events" },
  { label: "Create Event", href: "/create-event" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const communityLinks = [
  { label: "Join Our Community", href: "/signup" },
  { label: "Manage Events", href: "/manage-events" },
  { label: "Joined Events", href: "/joined-events" },
  { label: "Our Mission", href: "/our-mission" },
  { label: "Volunteer Opportunities", href: "/volunteer" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    Icon: UsersRound,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    Icon: Camera,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    Icon: BriefcaseBusiness,
  },
  {
    label: "X",
    href: "https://x.com/",
    Icon: X,
  },
];
function FooterLinkList({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-base font-bold uppercase tracking-[0.14em] text-foreground">
        {title}
      </h2>
      <ul className="mt-5 space-y-3.5">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="group inline-flex items-center gap-1 text-base text-muted-foreground transition-colors hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:hover:text-[#22A052]"
            >
              {label}
              <ArrowUpRight
                aria-hidden="true"
                size={13}
                className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.85fr_0.95fr_1.05fr] lg:gap-10">
          <section aria-labelledby="footer-brand" className="max-w-sm">
            <Link
              href="/"
              aria-label="Togetherly home"
              className="group inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45]"
            >
              <Image
                src="/images/logo/togetherlyLoge.png"
                alt=""
                width={428}
                height={400}
                className="size-11 object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
              />
              <span
                id="footer-brand"
                className="text-2xl font-extrabold tracking-tight text-foreground"
              >
                Together
                <span className="text-[#228B45] dark:text-[#22A052]">ly.</span>
              </span>
            </Link>

            <p className="mt-3 text-base font-medium text-[#228B45] dark:text-[#22A052]">
              Small Acts. Greater Impact.
            </p>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Togetherly connects people who want to make a positive difference
              in their communities through meaningful social development events.
            </p>

            <nav aria-label="Social media" className="mt-6">
              <ul className="flex items-center gap-2.5">
                {socialLinks.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Togetherly on ${label} (opens in a new tab)`}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50 hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] motion-reduce:transform-none motion-reduce:transition-none dark:hover:border-emerald-900 dark:hover:bg-emerald-950/50 dark:hover:text-[#22A052]"
                    >
                      <Icon
                        aria-hidden="true"
                        size={17}
                        strokeWidth={label === "X" ? 2.4 : 1.8}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          <FooterLinkList title="Quick Links" links={quickLinks} />
          <FooterLinkList title="Community" links={communityLinks} />

          <section aria-labelledby="footer-contact-title">
            <h2
              id="footer-contact-title"
              className="text-base font-bold uppercase tracking-[0.14em] text-foreground"
            >
              Get in touch
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              Questions or ideas? We would love to hear from you.
            </p>
            <address className="mt-5 space-y-4 not-italic">
              <a
                href="mailto:support@togetherly.com"
                className="flex items-center gap-3 text-base text-muted-foreground transition-colors hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:hover:text-[#22A052]"
              >
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/70 dark:text-[#22A052]">
                  <Mail aria-hidden="true" size={17} />
                </span>
                support@togetherly.com
              </a>
              <p className="flex items-center gap-3 text-base text-muted-foreground">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#228B45] dark:bg-emerald-950/70 dark:text-[#22A052]">
                  <MapPin aria-hidden="true" size={17} />
                </span>
                Bangladesh
              </p>
            </address>
          </section>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-base text-muted-foreground sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © 2026 Togetherly. All rights reserved.</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:hover:text-[#22A052]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="transition-colors hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:hover:text-[#22A052]"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
