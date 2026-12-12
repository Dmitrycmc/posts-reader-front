const ELLIPSIS = "…";
const WHITESPACE_RUN = /\s+/g;
const SPACE = " ";

export function makeSnippet(text: string, maxLength: number): string {
  const normalized = text.replace(WHITESPACE_RUN, SPACE).trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }

  let cut = normalized.slice(0, maxLength);
  if (normalized[maxLength] !== SPACE) {
    const lastSpace = cut.lastIndexOf(SPACE);
    if (lastSpace !== -1) {
      cut = cut.slice(0, lastSpace);
    }
  }

  return cut.trimEnd() + ELLIPSIS;
}
