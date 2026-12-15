import { loadMorePosts } from "@/app/actions/posts";
import { Heading } from "@/components/heading";
import { PageContainer } from "@/components/page-container";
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
    <PageContainer>
      <Heading level={1} className="mb-4 sm:mb-6">
        {messages.posts.heading}
      </Heading>
      <PostsList
        initialPosts={posts}
        initialHasMore={hasMore}
        authorNames={authorNames}
      />
    </PageContainer>
  );
}
