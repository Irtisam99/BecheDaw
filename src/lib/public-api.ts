import { connection } from "next/server";

// Loads public data (no login needed) inside a Server Component.
// Gives back undefined when our Express server does not answer,
// so one broken section does not break the whole page.
export async function getPublicData<T>(path: string): Promise<T | undefined> {
  await connection(); // load it for every visit, not once at build time

  try {
    const response = await fetch(process.env.NEXT_PUBLIC_API_URL + path, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000), // stop waiting after 10 seconds
    });
    return response.ok ? await response.json() : undefined;
  } catch {
    return undefined;
  }
}
