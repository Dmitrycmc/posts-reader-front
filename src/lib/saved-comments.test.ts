import { describe, expect, it } from "vitest";

import { appendSavedComment, readSavedComments } from "@/lib/saved-comments";

const KEY = "posts-reader:comments:1";

const comment = {
  postId: 1,
  id: 501,
  name: "Test",
  email: "test@example.com",
  body: "Hello",
};

const secondComment = { ...comment, id: 502, body: "Again" };

function createStorage(entries: Record<string, string> = {}): Storage {
  const items = new Map(Object.entries(entries));

  return {
    get length() {
      return items.size;
    },
    clear: () => items.clear(),
    getItem: (key) => items.get(key) ?? null,
    key: (index) => [...items.keys()][index] ?? null,
    removeItem: (key) => {
      items.delete(key);
    },
    setItem: (key, value) => {
      items.set(key, value);
    },
  };
}

function throwStorageError(): never {
  throw new Error("QuotaExceededError");
}

describe("saved comments", () => {
  it("reads appended comments in the order they were added", () => {
    const storage = createStorage();

    appendSavedComment(storage, 1, comment);
    appendSavedComment(storage, 1, secondComment);

    expect(readSavedComments(storage, 1)).toEqual([comment, secondComment]);
  });

  it("stores comments under the post key", () => {
    const storage = createStorage();

    appendSavedComment(storage, 1, comment);

    expect(storage.getItem(KEY)).not.toBeNull();
    expect(storage.length).toBe(1);
  });

  it("keeps posts apart", () => {
    const storage = createStorage();
    const otherComment = { ...comment, postId: 2 };

    appendSavedComment(storage, 1, comment);
    appendSavedComment(storage, 2, otherComment);

    expect(readSavedComments(storage, 1)).toEqual([comment]);
    expect(readSavedComments(storage, 2)).toEqual([otherComment]);
  });

  it("returns an empty list when nothing is saved", () => {
    expect(readSavedComments(createStorage(), 1)).toEqual([]);
  });

  it("returns an empty list for broken JSON", () => {
    const storage = createStorage({ [KEY]: "{broken" });

    expect(readSavedComments(storage, 1)).toEqual([]);
  });

  it.each([
    ["an object", "{}"],
    ["a string", '"text"'],
    ["a number", "1"],
    ["null", "null"],
  ])("returns an empty list when the stored value is %s", (_, value) => {
    const storage = createStorage({ [KEY]: value });

    expect(readSavedComments(storage, 1)).toEqual([]);
  });

  it("skips a broken item and keeps the rest", () => {
    const stored = [comment, { ...comment, id: "502" }, secondComment];
    const storage = createStorage({ [KEY]: JSON.stringify(stored) });

    expect(readSavedComments(storage, 1)).toEqual([comment, secondComment]);
  });

  it("does not throw when the storage is full", () => {
    const storage: Storage = {
      ...createStorage(),
      setItem: throwStorageError,
    };

    expect(() => appendSavedComment(storage, 1, comment)).not.toThrow();
    expect(readSavedComments(storage, 1)).toEqual([]);
  });

  it("does not throw when the storage is unavailable", () => {
    const storage: Storage = {
      ...createStorage(),
      getItem: throwStorageError,
      setItem: throwStorageError,
    };

    expect(readSavedComments(storage, 1)).toEqual([]);
    expect(() => appendSavedComment(storage, 1, comment)).not.toThrow();
  });
});
