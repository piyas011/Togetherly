import Link from "next/link";
import { LogIn, UserPlus } from "lucide-react";

const ProfileDropdown = () => (
  <div className="flex items-center gap-3">
    {/* Login Button */}
    <Link
      href="/login"
      className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-5 text-sm font-semibold text-[#111827] shadow-sm transition-all duration-300 hover:border-[#228B45] hover:bg-[#F0FDF4] hover:text-[#228B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] focus-visible:ring-offset-2 dark:border-[#374151] dark:bg-[#1F2937] dark:text-[#F9FAFB] dark:hover:border-[#22A052] dark:hover:bg-[#22A052]/10 dark:hover:text-[#22A052]"
    >
      <LogIn size={17} aria-hidden="true" />
      <span>Login</span>
    </Link>

    {/* Sign Up Button */}
    <Link
      href="/signup"
      className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#228B45] px-5 text-sm font-semibold text-white shadow-md shadow-[#228B45]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b7137] hover:shadow-lg hover:shadow-[#228B45]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45] focus-visible:ring-offset-2 dark:bg-[#22A052] dark:hover:bg-[#1c8b46]"
    >
      <UserPlus size={17} aria-hidden="true" />
      <span>Sign Up</span>
    </Link>
  </div>
);

export default ProfileDropdown;
