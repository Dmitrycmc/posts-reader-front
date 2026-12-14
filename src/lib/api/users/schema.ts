import { z } from "zod";

import type { User } from "@/types/api";

// Only the fields the app shows: the rest of the profile is dropped here.
export const userSchema: z.ZodType<User> = z.object({
  id: z.number(),
  name: z.string(),
});
