import { CircleAlert } from "lucide-react";

// A message for the whole form, like "Wrong email or password"
export default function FormMessage({ message }: { message: string }) {
  return (
    <div role="alert">
      {message && (
        <p className="flex items-start gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-destructive">
          <CircleAlert className="mt-0.5 size-5 shrink-0" />
          {message}
        </p>
      )}
    </div>
  );
}
