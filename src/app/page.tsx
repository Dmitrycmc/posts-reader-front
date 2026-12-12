import { PostCard } from "@/components/post-card";
import { getPosts } from "@/lib/api/posts";
import { POSTS_PAGE_SIZE } from "@/lib/constants";
import { ru } from "@/messages/ru";

export const dynamic = "force-dynamic";

const FIRST_POST_OFFSET = 0;

export default async function Home() {
  const posts = await getPosts(FIRST_POST_OFFSET, POSTS_PAGE_SIZE);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
      <h1 className="mb-6 text-2xl font-semibold">{ru.posts.heading}</h1>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <li key={post.id} className="min-w-0">
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </main>
  );
}
