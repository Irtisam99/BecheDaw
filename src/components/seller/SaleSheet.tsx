"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import DetailList from "@/components/dashboard/DetailList";
import PersonCell from "@/components/dashboard/PersonCell";
import StatusTag from "@/components/dashboard/StatusTag";
import Thumb from "@/components/dashboard/Thumb";
import ContactLink from "@/components/orders/ContactLink";
import OrderJourney from "@/components/orders/OrderJourney";
import Stars from "@/components/shared/Stars";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import type { useAction } from "@/hooks/useAction";
import { formatDate, formatMoney, shortId } from "@/lib/format";
import type { Sale } from "@/lib/types";
import SaleButton from "./SaleButton";

type SaleSheetProps = {
  sale?: Sale;
  isOpen: boolean;
  onClose: () => void;
  action: ReturnType<typeof useAction>;
};

// A panel from the right with one sale: where it is and who gets it
export default function SaleSheet({
  sale,
  isOpen,
  onClose,
  action,
}: SaleSheetProps) {
  // The number from the checkout is better than the one in the profile.
  const phone = sale?.shippingPhone ?? sale?.buyer?.phone;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full! overflow-y-auto p-6 text-base sm:max-w-lg!">
        <SheetTitle className="text-xl font-bold">
          Order {sale && shortId(sale._id)}
        </SheetTitle>

        {sale && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Thumb src={sale.listing?.images?.[0]} className="size-16" />
              <div className="min-w-0">
                <p className="font-semibold">
                  {sale.listing?.title ?? "Removed listing"}
                </p>
                <p className="font-heading text-2xl font-bold">
                  {formatMoney(sale.amount)}
                </p>
              </div>
            </div>

            <OrderJourney key={sale.status} order={sale} />

            {sale.refundStatus === "requested" && (
              <section className="rounded-xl bg-muted p-4">
                <h3 className="font-heading text-lg font-bold">
                  The buyer asks for a refund
                </h3>
                <p className="mt-1">{sale.refundReason}</p>
                <p className="mt-2 text-muted-foreground">
                  An admin decides about it. Wait with the parcel until then.
                </p>
              </section>
            )}

            <section>
              <h3 className="font-heading text-lg font-bold">
                {sale.status === "pending" ? "Not paid yet" : "Send it to"}
              </h3>
              <div className="mt-3 space-y-3">
                <PersonCell
                  name={sale.shippingName ?? sale.buyer?.name}
                  image={sale.buyer?.profileImage}
                />
                {sale.shippingAddress && (
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-1 size-4 shrink-0 text-primary" />
                    {sale.shippingAddress}
                  </p>
                )}
                {phone && (
                  <ContactLink icon={Phone} href={`tel:${phone}`}>
                    {phone}
                  </ContactLink>
                )}
                {sale.buyer?.email && (
                  <ContactLink icon={Mail} href={`mailto:${sale.buyer.email}`}>
                    {sale.buyer.email}
                  </ContactLink>
                )}
              </div>
            </section>

            <DetailList
              items={[
                { name: "Date", value: formatDate(sale.createdAt) },
                {
                  name: "Payment",
                  value: <StatusTag status={sale.paymentStatus} />,
                },
                {
                  name: "Refund",
                  value: sale.refundStatus && (
                    <StatusTag status={sale.refundStatus} />
                  ),
                },
              ]}
            />

            {sale.review && (
              <section>
                <h3 className="font-heading text-lg font-bold">
                  The buyer&apos;s review
                </h3>
                <Stars rating={sale.review.rating} className="mt-1 size-5" />
                <p className="mt-2">{sale.review.comment}</p>
              </section>
            )}

            <SaleButton sale={sale} action={action} className="h-12 w-full" />
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
