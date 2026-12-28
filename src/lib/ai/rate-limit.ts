const MAX_MESSAGES = 10; // for one person in one minute
const MINUTE = 60_000;

// When each person sent their last messages. It lives in the memory of the
// server, so it starts empty again when the server restarts.
const sentTimes = new Map<string, number[]>();

// Stops one person from using up our free Gemini limit.
export function isTooFast(person: string) {
  const now = Date.now();

  // Forget everything that is older than a minute.
  for (const [name, times] of sentTimes) {
    const recent = times.filter((time) => now - time < MINUTE);
    if (recent.length > 0) sentTimes.set(name, recent);
    else sentTimes.delete(name);
  }

  const times = sentTimes.get(person) ?? [];
  if (times.length >= MAX_MESSAGES) return true;
  sentTimes.set(person, [...times, now]);
  return false;
}
