import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ListingSlider from "@/components/home/ListingSlider";
import BuyBar from "@/components/listings/details/BuyBar";
import BuyBox from "@/components/listings/details/BuyBox";
import Gallery from "@/components/listings/details/Gallery";
import SellerCard from "@/components/listings/details/SellerCard";
import SellerReviews from "@/components/listings/details/SellerReviews";
import ViewCounter from "@/components/listings/details/ViewCounter";
import LoadError from "@/components/shared/LoadError";
import { formatMoney } from "@/lib/format";
import { getPublicData } from "@/lib/public-api";
import type { ListingDetails } from "@/lib/types";

// The title and the page both need the listing. "cache" loads it only once.
const getListing = cache((id: string) =>
  getPublicData<ListingDetails>(`/listings/${encodeURIComponent(id)}`)
);

// The name in the browser tab, and what Facebook shows for a shared link
export async function generateMetadata({
  params,
}: PageProps<"/listings/[id]">): Promise<Metadata> {
  const listing = await getListing((await params).id);
  if (!listing) return { title: "Listing | Bechedaw" };

  return {
    title: `${listing.title} | Bechedaw`,
    description: listing.description.slice(0, 150),
    openGraph: {
      title: `${listing.title}, ${formatMoney(listing.price)}`,
      images: listing.images.slice(0, 1),
    },
  };
}

export default async function ListingPage({
  params,
}: PageProps<"/listings/[id]">) {
  const listing = await getListing((await params).id);

  if (listing === null) notFound(); // opens not-found.tsx
  if (!listing) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <LoadError />
      </div>
    );
  }

  const { category, seller, reviews, similar } = listing;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      {listing.status === "active" && <ViewCounter id={listing._id} />}

      <nav
        aria-label="Where you are"
        className="mb-5 flex gap-2 text-muted-foreground [&_a]:shrink-0 [&_a]:underline-offset-4 [&_a]:hover:underline"
      >
        <Link href="/listings">Listings</Link>
        <span aria-hidden>/</span>
        {category && (
          <>
            <Link href={`/listings?category=${category._id}`}>{category.name}</Link>
            <span aria-hidden>/</span>
          </>
        )}
        <span className="truncate text-foreground">{listing.title}</span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <Gallery
          images={listing.images}
          title={listing.title}
          isSold={listing.status === "sold"}
        />
        <BuyBox listing={listing} />
      </div>

      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="font-heading text-2xl font-bold">Description</h2>
            <p className="mt-3 text-lg whitespace-pre-line wrap-anywhere">
              {listing.description}
            </p>
          </section>
          <SellerReviews reviews={reviews} />
        </div>
        <div className="max-lg:order-first lg:sticky lg:top-32">
          <SellerCard seller={seller} />
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-heading text-3xl font-bold">
            More in {category?.name ?? "this category"}
          </h2>
          <ListingSlider
            listings={similar}
            label="Similar listings"
            moreHref={category ? `/listings?category=${category._id}` : undefined}
          />
        </section>
      )}

      <BuyBar listing={listing} />
    </div>
  );
}
