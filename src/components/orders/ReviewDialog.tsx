"use client";

import { useState } from "react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/auth/FormButtons";
import { FieldError } from "@/components/auth/FormField";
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
import StarPicker from "./StarPicker";

type OrderDialogProps = {
  order?: Pick<Order, "_id"> & { listing?: { title: string } };
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
};

export default function ReviewDialog({
  order,
  isOpen,
  onClose,
  onSaved,
}: OrderDialogProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({ rating: "", comment: "" });
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const newErrors = {
      rating: rating ? "" : "Choose 1 to 5 stars",
      comment: comment.trim().length < 5 ? "Use at least 5 letters" : "",
    };
    setErrors(newErrors);
    if (newErrors.rating || newErrors.comment) return;

    setIsLoading(true);
    await api("/reviews", {
      method: "POST",
      body: { orderId: order?._id, rating, comment },
    })
      .then(() => {
        toast.success("Thank you for your review");
        onSaved();
        onClose();
      })
      .catch((error) => setMessage(error.message));
    setIsLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="p-6 text-base sm:max-w-lg!">
        <DialogTitle className="text-2xl font-bold">How was it?</DialogTitle>
        <DialogDescription className="text-base">
          Your review of {order?.listing?.title ?? "this order"} helps the next
          buyer. You can write one review for each order.
        </DialogDescription>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <StarPicker
              value={rating}
              onChange={(newRating) => {
                setRating(newRating);
                setErrors({ ...errors, rating: "" });
              }}
            />
            <FieldError name="rating" error={errors.rating} />
          </div>
          <TextAreaField
            label="Your review"
            name="comment"
            rows={4}
            maxLength={500}
            placeholder="Was it like the photos? Was the seller friendly?"
            value={comment}
            onChange={(event) => {
              setComment(event.target.value);
              setErrors({ ...errors, comment: "" });
            }}
            error={errors.comment}
          />
          <FormMessage message={message} />
          <SubmitButton isLoading={isLoading} loadingText="Sending...">
            Send review
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
