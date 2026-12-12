const CR_OR_CRLF = /\r\n?/g;

export function normalizeNewlines(value: string): string {
  return value.replace(CR_OR_CRLF, "\n");
}
