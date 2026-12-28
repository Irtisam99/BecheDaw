import { useState } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

type Action = {
  path: string;
  method: "PATCH" | "DELETE";
  body?: unknown;
  success: string; // the toast after it worked
};

type Question = Action & {
  title: string;
  text: string;
  button: string;
  isSafe?: boolean; // a normal button instead of a red one
};

// For buttons that change something on the server.
//   run(...)  does it immediately
//   ask(...)  opens "Are you sure?" first
//   dialog    must be placed somewhere in your page
export function useAction(onDone: () => void) {
  const [isBusy, setIsBusy] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState<Question>();

  const run = async ({ path, method, body, success }: Action) => {
    setIsBusy(true);
    await api(path, { method, body })
      .then(() => {
        toast.success(success);
        onDone();
      })
      .catch((error) => toast.error(error.message));
    setIsBusy(false);
    setIsOpen(false);
  };

  const ask = (newQuestion: Question) => {
    setQuestion(newQuestion);
    setIsOpen(true);
  };

  const dialog = (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent className="sm:max-w-md!">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-bold">
            {question?.title}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-base">
            {question?.text}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="h-11 px-5 text-base">
            Cancel
          </AlertDialogCancel>
          <Button
            variant={question?.isSafe ? "default" : "destructive"}
            disabled={isBusy}
            onClick={() => question && run(question)}
            className="h-11 px-5 text-base"
          >
            {isBusy ? "One moment..." : question?.button}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );

  return { run, ask, isBusy, dialog };
}
