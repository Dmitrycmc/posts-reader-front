import { MessageCircleIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/back-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Heading } from "@/components/heading";
import { PageContainer } from "@/components/page-container";
import { buttonVariants } from "@/components/ui/button";
import { getAuthorNames } from "@/lib/get-author-names";
import { getPostOrNotFound } from "@/lib/get-post-or-not-found";
import { getLocale } from "@/lib/get-locale";
import { routes } from "@/lib/routes";
import { getMessages } from "@/messages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostOrNotFound(id);

  return { title: post.title };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const messages = getMessages(await getLocale());
  const { id } = await params;
  const post = await getPostOrNotFound(id);
  const authorName = (await getAuthorNames())[post.userId];

  return (
    <PageContainer>
      <div className="mb-4 flex items-center gap-3">
        <BackLink href={routes.home()} label={messages.post.back} />
        <Breadcrumbs
          ariaLabel={messages.breadcrumbs.navLabel}
          items={[
            { label: messages.breadcrumbs.home, href: routes.home() },
            { label: post.title, truncate: true },
          ]}
        />
      </div>
      <div className="mb-4">
        <Heading level={1} className="break-words">
          {post.title}
        </Heading>
        {authorName && (
          <p className="mt-2 text-sm text-muted-foreground">
            {messages.post.author(authorName)}
          </p>
        )}
      </div>
      <p className="mb-4 break-words whitespace-pre-line sm:mb-6">
        {post.body}
      </p>
      <Link
        href={routes.comments(post.id)}
        className={buttonVariants({ className: "w-full sm:w-auto" })}
      >
        <MessageCircleIcon data-icon="inline-start" aria-hidden="true" />
        {messages.post.commentsLink}
      </Link>
    </PageContainer>
  );
}
