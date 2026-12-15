import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { getLocale } from "@/lib/get-locale";
import { getMessages } from "@/messages";

export default async function NotFound() {
  const messages = getMessages(await getLocale());

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold">{messages.notFound.title}</h1>
      <p className="mb-6 text-muted-foreground">{messages.notFound.message}</p>
      <Link href={routes.home()} className={buttonVariants()}>
        {messages.notFound.homeLink}
      </Link>
    </main>
  );
}
