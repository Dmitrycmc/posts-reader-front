import type { Metadata } from "next";

import { BackLink } from "@/components/back-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CommentsSection } from "@/components/comments-section";
import { getComments } from "@/lib/api/comments";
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
  const messages = getMessages(await getLocale());
  const post = await getPostOrNotFound(id);

  return { title: messages.comments.pageTitle(post.title) };
}

export default async function CommentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const messages = getMessages(await getLocale());
  const { id } = await params;
  // The API returns [] with 200 for missing posts, so check existence first.
  const post = await getPostOrNotFound(id);

  const comments = await getComments(post.id);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-4 sm:px-6 sm:py-6">
      <div className="mb-4 flex items-center gap-3">
        <BackLink
          href={routes.post(post.id)}
          label={messages.comments.backToPost}
        />
        <Breadcrumbs
          ariaLabel={messages.breadcrumbs.navLabel}
          items={[
            { label: messages.breadcrumbs.home, href: routes.home() },
            { label: post.title, href: routes.post(post.id), truncate: true },
            { label: messages.comments.heading },
          ]}
        />
      </div>
      <div className="mb-4 sm:mb-6">
        <h1 className="mb-2 text-xl sm:text-2xl font-semibold">
          {messages.comments.heading}
        </h1>
      </div>
      <CommentsSection postId={post.id} initialComments={comments} />
    </main>
  );
}
