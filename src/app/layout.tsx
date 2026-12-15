import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { routes } from "@/lib/routes";
import { LocaleProvider } from "@/components/locale-provider";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { getLocale } from "@/lib/get-locale";
import { getMessages } from "@/messages";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = getMessages(await getLocale());

  return {
    title: {
      default: site.title,
      template: `%s | ${site.title}`,
    },
    description: site.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const messages = getMessages(locale);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b-2 border-primary">
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <Link
              href={routes.home()}
              className="-ml-2 rounded-md px-2 py-1 font-semibold transition-colors motion-reduce:transition-none hover:bg-primary/10"
            >
              {messages.site.homeLink}
            </Link>
            <LocaleSwitcher
              locale={locale}
              label={messages.localeSwitcher.label}
            />
          </div>
        </header>
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
