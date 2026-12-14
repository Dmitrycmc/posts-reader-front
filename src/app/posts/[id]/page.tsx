import { ArrowLeftIcon, MessageCircleIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { getAuthorNames } from "@/lib/get-author-names";
import { getPostOrNotFound } from "@/lib/get-post-or-not-found";
import { routes } from "@/lib/routes";
import { ru } from "@/messages/ru";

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
  const { id } = await params;
  const post = await getPostOrNotFound(id);
  const authorName = (await getAuthorNames())[post.userId];

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
      <Link
        href={routes.home()}
        className={`${buttonVariants({ variant: "outline" })} mb-6`}
      >
        <ArrowLeftIcon data-icon="inline-start" aria-hidden="true" />
        {ru.post.back}
      </Link>
      <h1 className="mb-2 text-2xl font-semibold break-words">{post.title}</h1>
      {authorName && (
        <p className="mb-4 text-sm text-muted-foreground">
          {ru.post.author(authorName)}
        </p>
      )}
      <p className="mb-6 break-words whitespace-pre-line">{post.body}</p>
      <Link href={routes.comments(post.id)} className={buttonVariants()}>
        <MessageCircleIcon data-icon="inline-start" aria-hidden="true" />
        {ru.post.commentsLink}
      </Link>
    </main>
  );
}
