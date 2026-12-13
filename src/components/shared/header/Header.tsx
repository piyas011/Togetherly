import { Suspense } from "react";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import HeaderActions from "./HeaderActions";
import MobileMenu from "./MobileMenu";

const Header = () => (
  <div className="fixed inset-x-0 top-0 z-50 w-full border-b border-gray-200/80 bg-white/90 shadow-sm backdrop-blur-xl dark:border-gray-700 dark:bg-[#111827]/90">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[76px] lg:px-8">
      <Logo />
      <div className="hidden lg:block">
        <Suspense fallback={<div className="h-12 w-64" aria-hidden="true" />}>
          <NavLinks />
        </Suspense>
      </div>
      <div className="hidden lg:block">
        <HeaderActions />
      </div>
      <div className="flex items-center gap-2 lg:hidden">
        <HeaderActions compact />
        <MobileMenu />
      </div>
    </div>
  </div>
);

export default Header;
