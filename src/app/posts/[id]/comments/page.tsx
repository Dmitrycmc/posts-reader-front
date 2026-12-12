import Link from "next/link";
import { notFound } from "next/navigation";

import { CommentsSection } from "@/components/comments-section";
import { buttonVariants } from "@/components/ui/button";
import { getComments } from "@/lib/api/comments";
import { getPost } from "@/lib/api/posts";
import { parsePostId } from "@/lib/post-id";
import { routes } from "@/lib/routes";
import { ru } from "@/messages/ru";

export default async function CommentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const postId = parsePostId(id);
  if (postId === null) notFound();

  // The API returns [] with 200 for missing posts, so check existence first.
  const post = await getPost(postId);
  if (post === null) notFound();

  const comments = await getComments(postId);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold">{ru.comments.heading}</h1>
      <p className="mb-4 text-muted-foreground break-words">{post.title}</p>
      <Link
        href={routes.post(post.id)}
        className={`${buttonVariants({ variant: "outline" })} mb-6`}
      >
        {ru.comments.backToPost}
      </Link>
      <CommentsSection postId={post.id} initialComments={comments} />
    </main>
  );
}
