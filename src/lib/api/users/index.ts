import { cache } from "react";
import { z } from "zod";

import { httpRequest } from "@/lib/api/http";
import { userSchema } from "@/lib/api/users/schema";
import type { User } from "@/types/api";

const usersSchema = z.array(userSchema);

// Wrapped in cache() for the same reason as getPost.
export const getUsers = cache(async (): Promise<User[]> => {
  const data = await httpRequest("/users");
  return usersSchema.parse(data);
});
