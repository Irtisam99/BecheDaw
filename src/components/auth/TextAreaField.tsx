import { Textarea } from "@/components/ui/textarea";
import { FieldError } from "./FormField";

type TextAreaFieldProps = React.ComponentProps<"textarea"> & {
  label: string;
  name: string;
  value: string;
  maxLength: number;
  error?: string;
};

// Like FormField, but for longer texts. It also counts the letters.
export default function TextAreaField({
  label,
  name,
  value,
  maxLength,
  error,
  ...textareaProps
}: TextAreaFieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={name} className="font-medium">
          {label}
        </label>
        <span className="text-sm text-muted-foreground tabular-nums">
          {value.length}/{maxLength}
        </span>
      </div>
      <Textarea
        id={name}
        name={name}
        value={value}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className="mt-1.5 field-sizing-fixed bg-card px-4 py-3 md:text-base"
        {...textareaProps}
      />
      <FieldError name={name} error={error} />
    </div>
  );
}
