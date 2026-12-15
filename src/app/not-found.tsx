import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { getLocale } from "@/lib/get-locale";
import { getMessages } from "@/messages";

export default async function NotFound() {
  const messages = getMessages(await getLocale());

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-4 sm:px-6 sm:py-6">
      <h1 className="mb-2 text-xl sm:text-2xl font-semibold">
        {messages.notFound.title}
      </h1>
      <p className="mb-4 text-muted-foreground sm:mb-6">
        {messages.notFound.message}
      </p>
      <Link href={routes.home()} className={buttonVariants()}>
        {messages.notFound.homeLink}
      </Link>
    </main>
  );
}
