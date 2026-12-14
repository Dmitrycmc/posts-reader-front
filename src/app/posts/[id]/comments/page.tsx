import type { Metadata } from "next";

import { BackLink } from "@/components/back-link";
import { CommentsSection } from "@/components/comments-section";
import { getComments } from "@/lib/api/comments";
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

  return { title: ru.comments.pageTitle(post.title) };
}

export default async function CommentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  // The API returns [] with 200 for missing posts, so check existence first.
  const post = await getPostOrNotFound(id);

  const comments = await getComments(post.id);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
      <div className="mb-6 flex items-start gap-3">
        <BackLink href={routes.post(post.id)} label={ru.comments.backToPost} />
        <div className="min-w-0">
          <h1 className="mb-2 text-2xl font-semibold">{ru.comments.heading}</h1>
          <p className="text-muted-foreground break-words">{post.title}</p>
        </div>
      </div>
      <CommentsSection postId={post.id} initialComments={comments} />
    </main>
  );
}
