import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type DecisionButtonsProps = {
  isBusy: boolean;
  onApprove: () => void;
  onReject: () => void;
};

// "Approve" and "Reject", for anything that waits for the admin
export default function DecisionButtons({
  isBusy,
  onApprove,
  onReject,
}: DecisionButtonsProps) {
  return (
    <span className="inline-flex gap-2">
      <Button
        disabled={isBusy}
        onClick={onApprove}
        className="h-10 gap-1.5 px-3.5 text-base"
      >
        <Check />
        Approve
      </Button>
      <Button
        variant="outline"
        disabled={isBusy}
        onClick={onReject}
        className="h-10 gap-1.5 px-3.5 text-base"
      >
        <X />
        Reject
      </Button>
    </span>
  );
}
