// Turns an error code from BetterAuth into words a visitor understands.
const messages: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "Wrong email or password",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:
    "This email already has an account. Log in instead.",
  banned: "This account is banned. Contact us if you think it is a mistake.",
  // These two come back in the address after Google login.
  access_denied: "Google login was cancelled",
  account_not_linked:
    "This email already has a password account. Log in with your password.",
};

type AuthError = { code?: string; message?: string };

export function getAuthError({ code, message }: AuthError) {
  return messages[code ?? ""] || message || "Something went wrong. Try again.";
}
