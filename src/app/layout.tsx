import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/shared/header/Header";
import Footer from "@/components/shared/footer/Footer";

const roboto = Roboto({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Togetherly | Small Acts. Greater Impact.",
    template: "%s | Togetherly",
  },
  description:
    "Togetherly is a community-driven social development platform where people can create, discover, and join local volunteer events, support communities, and make a positive impact together.",
  keywords: [
    "Togetherly",
    "Social Development",
    "Community Events",
    "Volunteer",
    "Volunteer Events",
    "Community Service",
    "Social Impact",
    "Donation Events",
  ],
  applicationName: "Togetherly",
  authors: [{ name: "Togetherly Team" }],
  openGraph: {
    title: "Togetherly | Small Acts. Greater Impact.",
    description:
      "Connect with your community, join meaningful events, and make a positive difference together.",
    siteName: "Togetherly",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="h-16 shrink-0 lg:h-[76px]">
          <Header />
        </header>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
