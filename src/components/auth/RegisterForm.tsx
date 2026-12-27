"use client";

import { useState } from "react";
import Link from "next/link";
import { type FormErrors, validateRegister } from "@/lib/validation";
import AuthShell from "./AuthShell";
import { GoogleButton, SubmitButton } from "./FormButtons";
import FormField from "./FormField";
import FormMessage from "./FormMessage";
import PasswordField from "./PasswordField";
import PasswordRules from "./PasswordRules";
import PhotoPicker from "./PhotoPicker";
import RegisterPanel from "./RegisterPanel";
import RoleSelect, { type Role } from "./RoleSelect";

export default function RegisterForm({ initialRole }: { initialRole: Role }) {
  const [role, setRole] = useState<Role>(initialRole);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Save what was typed and remove the old error of that field.
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  // Keep the photo, and make a temporary address so we can show it.
  const handlePhoto = (newPhoto: File) => {
    URL.revokeObjectURL(photoPreview);
    setPhoto(newPhoto);
    setPhotoPreview(URL.createObjectURL(newPhoto));
    setErrors({ ...errors, photo: "" });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const newErrors = validateRegister({ ...values, photo });
    setErrors(newErrors);

    // Stop here if something is wrong, and move to the first wrong field.
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      document.getElementsByName(firstError)[0]?.focus();
      return;
    }

    setIsLoading(true);
    // TODO: 1. upload "photo" and get its link.
    // TODO: 2. register with BetterAuth, using values, the photo link and role.
    setMessage("Registration is not connected yet.");
    setIsLoading(false);
  };

  const handleGoogle = () => {
    // TODO: register with Google here.
    setMessage("Google sign up is not connected yet.");
  };

  return (
    <AuthShell
      title="Create your account"
      description="It takes about a minute."
      panel={
        <RegisterPanel
          name={values.name}
          photoPreview={photoPreview}
          role={role}
        />
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <RoleSelect role={role} onChange={setRole} />
        <PhotoPicker
          preview={photoPreview}
          error={errors.photo}
          onChange={handlePhoto}
        />
        <FormField
          label="Name"
          name="name"
          autoComplete="name"
          placeholder="Your full name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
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
        <div>
          <PasswordField
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
          />
          <PasswordRules password={values.password} />
        </div>
        <FormMessage message={message} />
        <SubmitButton isLoading={isLoading} loadingText="Creating account...">
          Create account
        </SubmitButton>
      </form>

      <GoogleButton onClick={handleGoogle} disabled={isLoading} />

      <p className="mt-6 text-center text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Login
        </Link>
      </p>
    </AuthShell>
  );
}
