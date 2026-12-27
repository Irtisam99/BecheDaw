import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type FormFieldProps = React.ComponentProps<"input"> & {
  label: string;
  name: string;
  error?: string;
};

// Label + input + error message.
// "children" is for something inside the input, like the show password button.
export default function FormField({
  label,
  name,
  error,
  className,
  children,
  ...inputProps
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      <div className="relative mt-1.5">
        <Input
          id={name}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className={cn("h-12 bg-card px-4 md:text-base", className)}
          {...inputProps}
        />
        {children}
      </div>
      <FieldError name={name} error={error} />
    </div>
  );
}

type FieldErrorProps = { name: string; error?: string };

export function FieldError({ name, error }: FieldErrorProps) {
  if (!error) return null;

  return (
    <p id={`${name}-error`} className="mt-1.5 text-sm text-destructive">
      {error}
    </p>
  );
}
