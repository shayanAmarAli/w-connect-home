// A Server Action called from the browser is a network request: on a dropped or failed connection the call rejects
// instead of returning the action's result, and an uncaught rejection inside a transition replaces the whole page with
// the error screen (losing what the user typed). `reach` turns that into the call site's own failure value.

export const OFFLINE = "We couldn't reach the server. Check your connection and try again.";

export async function reach<T>(call: Promise<T>, offline: T): Promise<T> {
  try {
    return await call;
  } catch (e) {
    // A redirect or notFound from the action is navigation, not a failure.
    if (e && typeof e === "object" && "digest" in e && String(e.digest).startsWith("NEXT_")) throw e;
    return offline;
  }
}
