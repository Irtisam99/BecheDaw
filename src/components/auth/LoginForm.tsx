"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";
import { type FormErrors, validateLogin } from "@/lib/validation";
import AuthShell from "./AuthShell";
import { GoogleButton, SubmitButton } from "./FormButtons";
import FormField from "./FormField";
import FormMessage from "./FormMessage";
import LoginPanel from "./LoginPanel";
import PasswordField from "./PasswordField";

type LoginFormProps = {
  googleError: string; // filled when Google login fails and sends the visitor back
  next: string; // the page that opens after login
};

export default function LoginForm({ googleError, next }: LoginFormProps) {
  const router = useRouter();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState(googleError);
  const [isLoading, setIsLoading] = useState(false);

  // Save what was typed and remove the old error of that field.
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const showError = (text: string) => {
    setMessage(text);
    toast.error("Login failed");
    setIsLoading(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const newErrors = validateLogin(values);
    setErrors(newErrors);

    // Stop here if something is wrong, and move to the first wrong field.
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      document.getElementsByName(firstError)[0]?.focus();
      return;
    }

    setIsLoading(true);
    const { data, error } = await authClient.signIn.email({
      email: values.email.trim(),
      password: values.password,
    });

    if (error) {
      showError(getAuthError(error));
      return;
    }

    toast.success(`Welcome back, ${data.user.name}`);
    router.push(next);
  };

  // Opens Google's page. Google sends the visitor back to callbackURL.
  const handleGoogle = async () => {
    setMessage("");
    setIsLoading(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: next,
      errorCallbackURL: "/login",
    });

    if (error) showError(getAuthError(error));
  };

  return (
    <AuthShell
      title="Welcome back"
      description="Log in to buy, sell and track your orders."
      panel={<LoginPanel />}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <PasswordField
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <FormMessage message={message} />
        <SubmitButton isLoading={isLoading} loadingText="Logging in...">
          Login
        </SubmitButton>
      </form>

      <GoogleButton onClick={handleGoogle} disabled={isLoading} />

      <p className="mt-6 text-center text-muted-foreground">
        New to Bechedaw?{" "}
        <Link
          href={next === "/" ? "/register" : `/register?next=${encodeURIComponent(next)}`}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
