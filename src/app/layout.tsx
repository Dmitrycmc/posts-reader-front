import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { HomeIcon } from "lucide-react";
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
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-pt-16 antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-10 border-b-2 border-primary bg-background">
          <div className="mx-auto flex w-full max-w-3xl h-14 items-center justify-between gap-4 px-4 sm:px-6">
            <Link
              href={routes.home()}
              aria-label={messages.site.homeLink}
              title={messages.site.homeLink}
              className="-ml-3 flex w-11 items-center justify-center self-stretch font-semibold transition-colors motion-reduce:transition-none hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring focus-visible:bg-primary/10 sm:w-auto sm:px-3"
            >
              <HomeIcon className="size-5 sm:hidden" aria-hidden="true" />
              <span className="hidden sm:inline">{messages.site.homeLink}</span>
            </Link>
            <div className="self-center">
              <LocaleSwitcher
                locale={locale}
                label={messages.localeSwitcher.label}
              />
            </div>
          </div>
        </header>
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
