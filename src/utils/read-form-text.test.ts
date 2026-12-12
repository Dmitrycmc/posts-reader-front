import { describe, expect, it } from "vitest";

import { readFormText } from "@/utils/read-form-text";

const FIELD_NAME = "title";

function buildFormData(...values: (string | Blob)[]): FormData {
  const formData = new FormData();
  for (const value of values) {
    formData.append(FIELD_NAME, value);
  }
  return formData;
}

describe("readFormText", () => {
  it.each(["text", "  padded \n", ""])(
    "returns the string value %j as is",
    (value) => {
      expect(readFormText(buildFormData(value), FIELD_NAME)).toBe(value);
    },
  );

  it("returns the first value of a duplicated field", () => {
    const formData = buildFormData("first", "second");

    expect(readFormText(formData, FIELD_NAME)).toBe("first");
  });

  it("returns an empty string for a missing field", () => {
    expect(readFormText(buildFormData(), FIELD_NAME)).toBe("");
  });

  it("returns an empty string for a File", () => {
    const file = new File(["content"], "note.txt");

    expect(readFormText(buildFormData(file), FIELD_NAME)).toBe("");
  });
});
