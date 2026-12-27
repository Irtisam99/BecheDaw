"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import FormField from "./FormField";

type PasswordFieldProps = Omit<
  React.ComponentProps<typeof FormField>,
  "label" | "name" | "type"
>;

// The normal form field, plus a button to show or hide the password
export default function PasswordField(props: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <FormField
      {...props}
      label="Password"
      name="password"
      type={isVisible ? "text" : "password"}
      className="pr-13"
    >
      <Button
        variant="ghost"
        aria-label={isVisible ? "Hide password" : "Show password"}
        onClick={() => setIsVisible(!isVisible)}
        className="absolute top-1 right-1 size-10 text-muted-foreground"
      >
        {isVisible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
      </Button>
    </FormField>
  );
}
