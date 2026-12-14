// Derived from the zod schemas, which are the single source of truth for the
// shapes. `import type` keeps zod and the schemas out of this module at runtime.
import type { z } from "zod";

import type { commentFormSchema } from "@/lib/api/comments/form-schema";
import type {
  commentSchema,
  createdCommentSchema,
} from "@/lib/api/comments/schema";
import type { postSchema } from "@/lib/api/posts/schema";
import type { userSchema } from "@/lib/api/users/schema";

export type Post = z.infer<typeof postSchema>;

export type User = z.infer<typeof userSchema>;

export type Comment = z.infer<typeof commentSchema>;

export type NewComment = z.infer<typeof commentFormSchema>;

export type CreatedComment = z.infer<typeof createdCommentSchema>;
