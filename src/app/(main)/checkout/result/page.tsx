import type { Metadata } from "next";
import Link from "next/link";
import PaymentResult from "@/components/checkout/PaymentResult";
import StatusScreen from "@/components/dashboard/StatusScreen";
import { buttonVariants } from "@/components/ui/button";
import { getOrdersHref } from "@/lib/links";
import { requireLogin } from "@/lib/session";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Your payment | Bechedaw" };

// Our Express server opens this page after the payment: /checkout/result?order=ID
export default async function CheckoutResultPage({
  searchParams,
}: PageProps<"/checkout/result">) {
  const { order } = await searchParams;
  const orderId = typeof order === "string" ? order : "";
  const user = await requireLogin(
    orderId
      ? `/checkout/result?order=${encodeURIComponent(orderId)}`
      : "/checkout/result"
  );
  const ordersHref = getOrdersHref(user.role);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      {orderId ? (
        <PaymentResult orderId={orderId} ordersHref={ordersHref} />
      ) : (
        <StatusScreen
          tag="Hmm"
          title="We could not read the answer"
          text="Look at your orders to see if the payment arrived."
        >
          <Link
            href={ordersHref}
            className={cn(
              buttonVariants(),
              "h-12 bg-marigold px-6 text-base text-marigold-foreground hover:bg-marigold/85"
            )}
          >
            My orders
          </Link>
        </StatusScreen>
      )}
    </div>
  );
}
