import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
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

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-2xl font-semibold break-words">{post.title}</h1>
      <p className="mb-6 break-words whitespace-pre-line">{post.body}</p>
      <Link href={routes.comments(post.id)} className={buttonVariants()}>
        {ru.post.commentsLink}
      </Link>
    </main>
  );
}
