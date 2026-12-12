import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { ru } from "@/messages/ru";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold">{ru.notFound.title}</h1>
      <p className="mb-6 text-muted-foreground">{ru.notFound.message}</p>
      <Link href={routes.home()} className={buttonVariants()}>
        {ru.notFound.homeLink}
      </Link>
    </main>
  );
}
