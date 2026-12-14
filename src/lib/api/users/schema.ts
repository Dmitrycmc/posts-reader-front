import { z } from "zod";

// Only the fields the app shows: the rest of the profile is dropped here.
export const userSchema = z.object({
  id: z.number(),
  name: z.string(),
});
