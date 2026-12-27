import { LoaderCircle } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";

type SubmitButtonProps = {
  isLoading: boolean;
  loadingText: string;
  children: React.ReactNode;
};

// While loading, it shows a spinner and cannot be clicked twice.
export function SubmitButton({
  isLoading,
  loadingText,
  children,
}: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={isLoading}
      className="h-12 w-full gap-2 text-base"
    >
      {isLoading && <LoaderCircle className="size-5 animate-spin" />}
      {isLoading ? loadingText : children}
    </Button>
  );
}

type GoogleButtonProps = { onClick: () => void; disabled: boolean };

// The "or" line and the Google button
export function GoogleButton({ onClick, disabled }: GoogleButtonProps) {
  return (
    <>
      <div className="my-5 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
      <Button
        variant="outline"
        onClick={onClick}
        disabled={disabled}
        className="h-12 w-full gap-3 bg-card text-base"
      >
        <FcGoogle className="size-5" />
        Continue with Google
      </Button>
    </>
  );
}
