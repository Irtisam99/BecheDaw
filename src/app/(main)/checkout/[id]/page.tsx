import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, MapPin, ShieldCheck } from "lucide-react";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import CheckoutSteps from "@/components/checkout/CheckoutSteps";
import LoadError from "@/components/shared/LoadError";
import Photo from "@/components/shared/Photo";
import { getConditionName } from "@/lib/conditions";
import { formatMoney } from "@/lib/format";
import { getPublicData } from "@/lib/public-api";
import { requireLogin } from "@/lib/session";
import type { ListingDetails } from "@/lib/types";

export const metadata: Metadata = { title: "Checkout | Bechedaw" };

// "id" is the listing that someone wants to buy.
export default async function CheckoutPage({
  params,
}: PageProps<"/checkout/[id]">) {
  const { id } = await params;
  const user = await requireLogin(`/checkout/${id}`);
  if (user.role === "admin") redirect("/unauthorized");

  const listing = await getPublicData<ListingDetails>(
    `/listings/${encodeURIComponent(id)}`
  );
  if (listing === null) notFound();

  // Sold, or your own item? The listing page explains why you can't buy it.
  if (listing && (listing.status === "sold" || listing.seller._id === user.id)) {
    redirect(`/listings/${id}`);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Link
        href={`/listings/${id}`}
        className="inline-flex items-center gap-2 py-1 font-medium text-primary underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-4" />
        Back to the listing
      </Link>

      {!listing && (
        <div className="mt-6">
          <LoadError />
        </div>
      )}
      {listing && (
        <>
          <div className="mt-4 mb-8">
            <CheckoutSteps place={0} />
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
            <section className="min-w-0 rounded-xl border bg-card p-5 sm:p-8">
              <h1 className="mb-6 font-heading text-3xl font-bold">
                Where should it go?
              </h1>
              <CheckoutForm listing={{ _id: listing._id, price: listing.price }} />
            </section>

            <aside className="min-w-0 overflow-hidden rounded-xl border bg-card max-lg:order-first lg:sticky lg:top-32">
              <div className="flex gap-4 p-5 lg:block lg:p-0">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-lg lg:aspect-16/10 lg:h-auto lg:w-full lg:rounded-none">
                  <Photo
                    src={listing.images[0]}
                    alt=""
                    sizes="(min-width: 1024px) 420px, 96px"
                    isFirst
                  />
                </div>
                <div className="min-w-0 lg:p-5 lg:pb-0">
                  <h2 className="line-clamp-2 font-heading text-xl font-bold wrap-anywhere">
                    {listing.title}
                  </h2>
                  <p className="mt-1 text-muted-foreground">
                    {getConditionName(listing.condition)}, sold by{" "}
                    {listing.seller.businessName || listing.seller.name}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm">
                    <MapPin className="size-4 shrink-0 text-primary" />
                    <span className="truncate">{listing.location}</span>
                  </p>
                </div>
              </div>

              <div className="space-y-4 px-5 pb-5 lg:pt-5">
                <p className="flex items-baseline justify-between border-t pt-4">
                  <span className="text-lg font-medium">You pay</span>
                  <span className="font-heading text-3xl font-bold">
                    {formatMoney(listing.price)}
                  </span>
                </p>
                <p className="flex gap-2.5 text-muted-foreground">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success" />
                  You pay on the page of SSLCommerz. We never see your card or
                  your PIN.
                </p>
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
