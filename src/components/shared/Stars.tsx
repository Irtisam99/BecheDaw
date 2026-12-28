import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type StarsProps = { rating: number; className?: string };

export default function Stars({ rating, className }: StarsProps) {
  return (
    <span role="img" aria-label={`${rating} of 5 stars`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            "size-4",
            star <= rating
              ? "fill-marigold text-marigold"
              : "text-muted-foreground/40",
            className
          )}
        />
      ))}
    </span>
  );
}
