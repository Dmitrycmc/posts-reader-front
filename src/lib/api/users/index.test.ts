import { beforeEach, describe, expect, it, vi } from "vitest";
import { ZodError } from "zod";

import { httpRequest } from "@/lib/api/http";
import { getUsers } from "@/lib/api/users";

vi.mock("@/lib/api/http", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api/http")>()),
  httpRequest: vi.fn(),
}));

const user = { id: 1, name: "Leanne Graham" };

describe("getUsers", () => {
  const requestMock = vi.mocked(httpRequest);

  beforeEach(() => {
    requestMock.mockReset();
  });

  it("calls the users URL and drops fields the app does not use", async () => {
    requestMock.mockResolvedValue([{ ...user, email: "a@b.c", phone: "1" }]);

    await expect(getUsers()).resolves.toEqual([user]);
    expect(requestMock).toHaveBeenCalledWith("/users");
  });

  it("rejects with ZodError on an invalid element", async () => {
    requestMock.mockResolvedValue([{ id: "1", name: "x" }]);

    await expect(getUsers()).rejects.toBeInstanceOf(ZodError);
  });
});
