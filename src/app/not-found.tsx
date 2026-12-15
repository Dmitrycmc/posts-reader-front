import Link from "next/link";
import { Heading } from "@/components/heading";
import { PageContainer } from "@/components/page-container";
import { buttonVariants } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { getLocale } from "@/lib/get-locale";
import { getMessages } from "@/messages";

export default async function NotFound() {
  const messages = getMessages(await getLocale());

  return (
    <PageContainer>
      <Heading level={1} className="mb-2">
        {messages.notFound.title}
      </Heading>
      <p className="mb-4 text-muted-foreground sm:mb-6">
        {messages.notFound.message}
      </p>
      <Link href={routes.home()} className={buttonVariants()}>
        {messages.notFound.homeLink}
      </Link>
    </PageContainer>
  );
}
