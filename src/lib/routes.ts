// The URL format is also defined in the rewrites in next.config.ts
// and must stay in sync with it.
const HOME_PATH = "/";
const POST_PATH_PREFIX = "/post-";
const COMMENTS_PATH_SUFFIX = "-comments";

const post = (id: number): string => `${POST_PATH_PREFIX}${id}`;
const comments = (id: number): string => `${post(id)}${COMMENTS_PATH_SUFFIX}`;

export const routes = {
  home: (): string => HOME_PATH,
  post,
  comments,
};
