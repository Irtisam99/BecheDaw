import { connection } from "next/server";

// Loads public data (no login needed) inside a Server Component.
// Gives back null when the thing does not exist, and undefined when our Express
// server does not answer. So one broken section does not break the whole page.
export async function getPublicData<T>(
  path: string
): Promise<T | null | undefined> {
  await connection(); // load it for every visit, not once at build time

  try {
    const response = await fetch(process.env.NEXT_PUBLIC_API_URL + path, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000), // stop waiting after 10 seconds
    });
    if ([400, 404].includes(response.status)) return null;
    return response.ok ? await response.json() : undefined;
  } catch {
    return undefined;
  }
}
