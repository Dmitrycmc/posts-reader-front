import { getUsers } from "@/lib/api/users";

export type AuthorNames = Partial<Record<number, string>>;

// Author names are secondary: without them the posts are still readable.
export async function getAuthorNames(): Promise<AuthorNames> {
  try {
    const users = await getUsers();
    return Object.fromEntries(users.map((user) => [user.id, user.name]));
  } catch (error) {
    console.error(error);
    return {};
  }
}
