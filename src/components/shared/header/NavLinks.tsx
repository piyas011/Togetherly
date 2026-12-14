"use client";

import { CalendarDays, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/upcoming-events", label: "Upcoming Events", Icon: CalendarDays },
];

export default function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="rounded-full border border-gray-200/80 bg-gray-50/80 p-1 dark:border-gray-700 dark:bg-[#1F2937]"
    >
      <ul className="flex items-center gap-1">
        {links.map(({ href, label, Icon }) => {
          const active =
            pathname === href ||
            (href !== "/" && pathname.startsWith(`${href}/`));
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] ${active ? "bg-white text-[#228B45] shadow-sm dark:bg-[#111827] dark:text-[#22A052]" : "text-gray-600 hover:bg-white/80 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700/70 dark:hover:text-white"}`}
              >
                <Icon aria-hidden="true" size={17} strokeWidth={2} />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
