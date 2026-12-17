import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";
import CurrentYear from "@/components/auth/CurrentYear";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  description: string;
  footerText: string;
  footerLink: string;
  footerLinkText: string;
}

export default function AuthLayout({
  children,
  title,
  description,
  footerText,
  footerLink,
  footerLinkText,
}: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-4 py-12 text-gray-900 dark:bg-[#111827] dark:text-gray-100">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-green-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-green-500/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="mb-8 flex flex-col items-center">
          <Image
            src="/images/logo/togetherlyLoge.png"
            alt="Togetherly"
            width={65}
            height={65}
            className="mb-3 object-contain"
          />

          <h1 className="text-2xl font-bold tracking-tight">Togetherly</h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Small Acts. Greater Impact.
          </p>
        </Link>

        {/* Auth Card */}
        <div className="rounded-2xl border border-gray-200 bg-[#F9FAFB] p-6 shadow-xl shadow-gray-200/40 sm:p-8 dark:border-gray-700 dark:bg-[#1F2937] dark:shadow-black/10">
          <div className="mb-7 text-center">
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {description}
            </p>
          </div>

          {children}

          <div className="mt-7 border-t border-gray-200 pt-6 text-center text-sm dark:border-gray-700">
            <span className="text-gray-500 dark:text-gray-400">
              {footerText}{" "}
            </span>

            <Link
              href={footerLink}
              className="font-semibold text-[#228B45] hover:underline dark:text-[#22A052]"
            >
              {footerLinkText}
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          © <CurrentYear /> Togetherly. All rights reserved.
        </p>
      </div>
    </main>
  );
}
