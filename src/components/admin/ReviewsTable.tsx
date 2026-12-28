"use client";

import { useState } from "react";
import { Star, Trash2 } from "lucide-react";
import DataTable from "@/components/dashboard/DataTable";
import PersonCell from "@/components/dashboard/PersonCell";
import SearchInput from "@/components/dashboard/SearchInput";
import SelectFilter from "@/components/dashboard/SelectFilter";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/useAction";
import { useList } from "@/hooks/useList";
import { formatDate } from "@/lib/format";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";

const ratingOptions = [
  { value: "", name: "Every rating" },
  { value: "5", name: "5 stars" },
  { value: "4", name: "4 stars" },
  { value: "3", name: "3 stars" },
  { value: "2", name: "2 stars" },
  { value: "1", name: "1 star" },
];

export default function ReviewsTable() {
  const [rating, setRating] = useState("");
  const list = useList<Review>("/reviews/all", { rating });
  const { ask, dialog } = useAction(list.reload);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <SearchInput
          placeholder="Search words or people"
          value={list.text}
          onChange={list.changeText}
        />
        <SelectFilter
          label="Rating"
          options={ratingOptions}
          value={rating}
          onChange={setRating}
        />
      </div>

      <DataTable
        list={list}
        empty={{
          title: "No reviews yet",
          text: "Buyers can write one after their order is delivered.",
        }}
        columns={[
          {
            title: "Written by",
            cell: (review) => (
              <PersonCell
                name={review.reviewer?.name}
                detail={formatDate(review.createdAt)}
                image={review.reviewer?.profileImage}
              />
            ),
          },
          { title: "Rating", cell: (review) => <Stars rating={review.rating} /> },
          {
            title: "Review",
            cell: (review) => (
              <p className="max-xl:text-right">{review.comment}</p>
            ),
          },
          {
            title: "About",
            cell: (review) => (
              <div className="max-xl:text-right">
                <p>{review.listing?.title ?? "Removed listing"}</p>
                <p className="text-sm text-muted-foreground">
                  Sold by {review.seller?.name ?? "a deleted account"}
                </p>
              </div>
            ),
          },
          {
            title: "Actions",
            isRight: true,
            cell: (review) => (
              <Button
                variant="destructive"
                onClick={() =>
                  ask({
                    title: "Remove this review?",
                    text: "It is deleted for good. Only do this for abusive or fake reviews.",
                    button: "Remove review",
                    path: `/reviews/${review._id}`,
                    method: "DELETE",
                    success: "Review removed",
                  })
                }
                className="h-10 gap-1.5 px-3.5 text-base"
              >
                <Trash2 />
                Remove
              </Button>
            ),
          },
        ]}
      />
      {dialog}
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} of 5 stars`} className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            "size-4",
            star <= rating
              ? "fill-marigold text-marigold"
              : "text-muted-foreground/40"
          )}
        />
      ))}
    </span>
  );
}
