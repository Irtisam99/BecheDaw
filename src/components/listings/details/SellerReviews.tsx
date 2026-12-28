import { EmptyMessage } from "@/components/dashboard/Messages";
import PersonCell from "@/components/dashboard/PersonCell";
import Reveal from "@/components/shared/Reveal";
import Stars from "@/components/shared/Stars";
import { formatDate } from "@/lib/format";
import type { ListingDetails } from "@/lib/types";

// The newest reviews from people who bought something from this seller
export default function SellerReviews({
  reviews,
}: {
  reviews: ListingDetails["reviews"];
}) {
  return (
    <section>
      <h2 className="font-heading text-2xl font-bold">What buyers say</h2>
      {reviews.length === 0 && (
        <div className="mt-4 rounded-xl border bg-card">
          <EmptyMessage
            title="No reviews yet"
            text="The first buyer can write one after the item arrives."
          />
        </div>
      )}
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {reviews.map((review) => (
          <li key={review._id}>
            <Reveal className="flex h-full flex-col rounded-xl border bg-card p-5">
              <Stars rating={review.rating} />
              <p className="mt-3 mb-4 wrap-anywhere">{review.comment}</p>
              <div className="mt-auto">
                <PersonCell
                  name={review.reviewer?.name}
                  detail={formatDate(review.createdAt)}
                  image={review.reviewer?.profileImage}
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
