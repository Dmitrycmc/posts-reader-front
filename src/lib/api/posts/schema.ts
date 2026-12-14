import { z } from "zod";

// Shape captured from a real jsonplaceholder response on 2026-12-12.
export const postSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});
