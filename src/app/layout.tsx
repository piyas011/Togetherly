import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/shared/header/Header";
import Footer from "@/components/shared/footer/Footer";
import ThemeProvider from "@/contexts/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";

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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${roboto.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header className="h-16 shrink-0 lg:h-19">
            <Header />
          </header>
          {children}
          <Footer />
          <Toaster richColors position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
