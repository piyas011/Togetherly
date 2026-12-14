"use client";

import { Suspense, useState } from "react";
import { Menu, X } from "lucide-react";
import NavLinks from "./NavLinks";
import ProfileDropdown from "./ProfileDropdown";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] dark:border-gray-700 dark:bg-[#1F2937] dark:text-gray-100 dark:hover:bg-gray-700"
      >
        {open ? (
          <X aria-hidden="true" size={20} />
        ) : (
          <Menu aria-hidden="true" size={20} />
        )}
      </button>
      <div
        id="mobile-navigation"
        aria-hidden={!open}
        className={`absolute inset-x-0 top-full border-b border-gray-200 bg-white px-4 shadow-lg transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none dark:border-gray-700 dark:bg-[#111827] sm:px-6 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 py-5">
          <Suspense fallback={<div className="h-12" aria-hidden="true" />}>
            <NavLinks onNavigate={() => setOpen(false)} />
          </Suspense>
          <div onClick={() => setOpen(false)}>
            <ProfileDropdown />
          </div>
        </div>
      </div>
    </>
  );
}
