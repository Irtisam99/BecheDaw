import { Check } from "lucide-react";
import { passwordRules } from "@/lib/validation";
import { cn } from "@/lib/utils";

// The password rules. Each one turns green when the password follows it.
export default function PasswordRules({ password }: { password: string }) {
  return (
    <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
      {passwordRules.map((rule) => {
        const passed = rule.test(password);

        return (
          <li
            key={rule.label}
            className={cn(
              "flex items-center gap-1.5 transition-colors",
              passed ? "text-success" : "text-muted-foreground"
            )}
          >
            <span
              className={cn(
                "grid size-4 place-items-center rounded-full border transition-colors",
                passed && "border-success bg-success text-success-foreground"
              )}
            >
              {passed && <Check className="size-3" strokeWidth={3} />}
            </span>
            {rule.label}
            <span className="sr-only">{passed ? "(done)" : "(missing)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
