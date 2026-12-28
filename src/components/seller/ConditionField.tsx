import { FieldError } from "@/components/auth/FormField";
import { conditions } from "@/lib/conditions";

type ConditionFieldProps = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

// Four cards to choose the condition. They are normal radio buttons inside.
export default function ConditionField({
  value,
  error,
  onChange,
}: ConditionFieldProps) {
  return (
    <fieldset aria-describedby={error ? "condition-error" : undefined}>
      <legend className="font-medium">Condition</legend>
      <div className="mt-1.5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {conditions.map((condition) => (
          <label
            key={condition.value}
            className="cursor-pointer rounded-xl border bg-card p-3 outline-offset-2 outline-ring transition-colors hover:border-primary/50 has-checked:border-primary has-checked:bg-primary/8 has-focus-visible:outline-2"
          >
            <input
              type="radio"
              name="condition"
              value={condition.value}
              checked={value === condition.value}
              onChange={() => onChange(condition.value)}
              className="sr-only"
            />
            <span className="block font-medium">{condition.name}</span>
            <span className="block text-sm text-muted-foreground">
              {condition.text}
            </span>
          </label>
        ))}
      </div>
      <FieldError name="condition" error={error} />
    </fieldset>
  );
}
