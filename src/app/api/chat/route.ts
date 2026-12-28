import { askGemini } from "@/lib/ai/ask-gemini";
import { isTooFast } from "@/lib/ai/rate-limit";
import { getAuth } from "@/lib/auth";
import type { ChatMessage } from "@/lib/types";

export const maxDuration = 60; // seconds that Vercel may wait for the answer

const sendError = (message: string, status: number) =>
  Response.json({ message }, { status });

// Anyone can send anything here, so keep only real messages, and not too many.
function readMessages(body: { messages?: unknown } | null): ChatMessage[] {
  if (!Array.isArray(body?.messages)) return [];
  return body.messages
    .filter(
      (message) =>
        ["user", "assistant"].includes(message?.role) &&
        typeof message?.content === "string" &&
        message.content.trim()
    )
    .slice(-12)
    .map(({ role, content }) => ({
      role,
      content: content.trim().slice(0, 2000),
    }));
}

// The chat window sends the conversation here, and we ask Gemini.
// This way the Gemini key stays secret on the server.
export async function POST(request: Request) {
  try {
    const auth = await getAuth();
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session && process.env.CHATBOT_REQUIRE_AUTH !== "false") {
      return sendError("Log in to use the assistant.", 401);
    }

    const messages = readMessages(await request.json().catch(() => null));
    if (messages.at(-1)?.role !== "user") {
      return sendError("Write a message first.", 400);
    }

    // A visitor has no id, so we use the address of their internet connection.
    const person =
      session?.user.id ?? request.headers.get("x-forwarded-for") ?? "visitor";
    if (isTooFast(person)) {
      return sendError("That was very fast. Wait a minute and try again.", 429);
    }

    return Response.json(await askGemini(messages));
  } catch (error) {
    console.error("Chat failed:", error instanceof Error ? error.message : error);

    // 429 from Google means that our free limit is used up for now.
    const { status } = error as { status?: number };
    return status === 429
      ? sendError("Many people are asking right now. Try again in a minute.", 429)
      : sendError("I can't answer right now. Please try again in a minute.", 502);
  }
}
