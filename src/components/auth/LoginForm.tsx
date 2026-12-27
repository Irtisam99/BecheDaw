"use client";

import { useState } from "react";
import Link from "next/link";
import { type FormErrors, validateLogin } from "@/lib/validation";
import AuthShell from "./AuthShell";
import { GoogleButton, SubmitButton } from "./FormButtons";
import FormField from "./FormField";
import FormMessage from "./FormMessage";
import LoginPanel from "./LoginPanel";
import PasswordField from "./PasswordField";

export default function LoginForm() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Save what was typed and remove the old error of that field.
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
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
    // TODO: log in with BetterAuth here, using values.email and values.password.
    setMessage("Login is not connected yet.");
    setIsLoading(false);
  };

  const handleGoogle = () => {
    // TODO: log in with Google here.
    setMessage("Google login is not connected yet.");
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
          href="/register"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
