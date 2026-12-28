import { authClient } from "./auth-client";
import type { FormErrors } from "./validation";

// An error from our Express server. "errors" has one message for each wrong field.
export class ApiError extends Error {
  errors: FormErrors;

  constructor(message: string, errors: FormErrors = {}) {
    super(message);
    this.errors = errors;
  }
}

type ApiOptions = { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: unknown };

// Calls our Express server with the login token.
// Example: api<Category[]>("/categories/all")
export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const { method = "GET", body } = options;
  const { data } = await authClient.token();

  let response: Response;
  try {
    response = await fetch(process.env.NEXT_PUBLIC_API_URL + path, {
      method,
      headers: {
        Authorization: `Bearer ${data?.token}`,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("The server did not answer. Try again in a moment.");
  }

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(result?.message ?? "Something went wrong", result?.errors);
  }
  return result;
}
