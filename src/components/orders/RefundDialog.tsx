"use client";

import { useState } from "react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/auth/FormButtons";
import FormMessage from "@/components/auth/FormMessage";
import TextAreaField from "@/components/auth/TextAreaField";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";
import type { Order } from "@/lib/types";

type RefundDialogProps = {
  order?: Pick<Order, "_id">;
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
};

export default function RefundDialog({
  order,
  isOpen,
  onClose,
  onSaved,
}: RefundDialogProps) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (reason.trim().length < 10) {
      setError("Use at least 10 letters");
      return;
    }

    setIsLoading(true);
    await api(`/orders/mine/${order?._id}/refund`, {
      method: "PATCH",
      body: { reason },
    })
      .then(() => {
        toast.success("Your request was sent to our team");
        onSaved();
        onClose();
      })
      .catch((error) => setMessage(error.message));
    setIsLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="p-6 text-base sm:max-w-lg!">
        <DialogTitle className="text-2xl font-bold">Ask for a refund</DialogTitle>
        <DialogDescription className="text-base">
          An admin reads your reason and decides. You can ask once for each
          order.
        </DialogDescription>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <TextAreaField
            label="What is wrong?"
            name="reason"
            rows={4}
            maxLength={500}
            placeholder="The screen has a crack that was not in the photos"
            value={reason}
            onChange={(event) => {
              setReason(event.target.value);
              setError("");
            }}
            error={error}
          />
          <FormMessage message={message} />
          <SubmitButton isLoading={isLoading} loadingText="Sending...">
            Send request
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
