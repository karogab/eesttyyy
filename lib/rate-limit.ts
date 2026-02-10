const store = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

function getClientKey(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";
  return ip;
}

export function checkRateLimit(req: Request): boolean {
  const key = getClientKey(req);
  const now = Date.now();
  let timestamps = store.get(key) ?? [];

  timestamps = timestamps.filter((t) => now - t < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    return false;
  }
  timestamps.push(now);
  store.set(key, timestamps);
  return true;
}
