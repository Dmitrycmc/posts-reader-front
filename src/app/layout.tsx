import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { routes } from "@/lib/routes";
import { ru } from "@/messages/ru";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: ru.site.title,
    template: `%s | ${ru.site.title}`,
  },
  description: ru.site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-black/10 dark:border-white/15">
          <div className="mx-auto w-full max-w-3xl px-4 py-3 sm:px-6">
            <Link
              href={routes.home()}
              className="font-semibold hover:underline"
            >
              {ru.site.homeLink}
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
