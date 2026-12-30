/**
 * Where to go after logging in: only a same-origin path ("/post-a-brief?x=1"). Anything else — absolute URLs,
 * protocol-relative "//evil.com", "/\evil.com" (browsers read the backslash as a slash), control characters — becomes "/".
 */
export function safeNext(value: unknown): string {
  return typeof value === "string" && /^\/(?![/\\])/.test(value) && !/[\u0000-\u001f\u007f]/.test(value) ? value : "/";
}
