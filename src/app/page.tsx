import { loadMorePosts } from "@/app/actions/posts";
import { PostsList } from "@/components/posts-list";
import { getAuthorNames } from "@/lib/get-author-names";
import { getLocale } from "@/lib/get-locale";
import { getMessages } from "@/messages";

export const dynamic = "force-dynamic";

const FIRST_POST_OFFSET = 0;

export default async function Home() {
  const messages = getMessages(await getLocale());
  const [{ posts, hasMore }, authorNames] = await Promise.all([
    loadMorePosts(FIRST_POST_OFFSET),
    getAuthorNames(),
  ]);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-4 sm:px-6 sm:py-6">
      <h1 className="mb-4 text-xl sm:text-2xl sm:mb-6 font-semibold">
        {messages.posts.heading}
      </h1>
      <PostsList
        initialPosts={posts}
        initialHasMore={hasMore}
        authorNames={authorNames}
      />
    </main>
  );
}
