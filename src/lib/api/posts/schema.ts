import { z } from "zod";

import type { Post } from "@/types/api";

export const postSchema: z.ZodType<Post> = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});
