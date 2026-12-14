import { beforeEach, describe, expect, it, vi } from "vitest";

import { getUsers } from "@/lib/api/users";
import { getAuthorNames } from "@/lib/get-author-names";

vi.mock("@/lib/api/users");

describe("getAuthorNames", () => {
  const getUsersMock = vi.mocked(getUsers);

  beforeEach(() => {
    getUsersMock.mockReset();
  });

  it("maps user ids to names", async () => {
    getUsersMock.mockResolvedValue([
      { id: 1, name: "Ann" },
      { id: 2, name: "Bob" },
    ]);

    await expect(getAuthorNames()).resolves.toEqual({ 1: "Ann", 2: "Bob" });
  });

  // Author names are secondary: their failure must not break the page.
  it("returns an empty map and logs when the request fails", async () => {
    const error = new Error("upstream failed");
    const logMock = vi.spyOn(console, "error").mockImplementation(() => {});
    getUsersMock.mockRejectedValue(error);

    await expect(getAuthorNames()).resolves.toEqual({});
    expect(logMock).toHaveBeenCalledWith(error);
    logMock.mockRestore();
  });
});
