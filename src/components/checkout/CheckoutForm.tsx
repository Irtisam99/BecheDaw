"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lock } from "lucide-react";
import { SubmitButton } from "@/components/auth/FormButtons";
import FormField from "@/components/auth/FormField";
import FormMessage from "@/components/auth/FormMessage";
import HangingTag from "@/components/auth/HangingTag";
import TextAreaField from "@/components/auth/TextAreaField";
import { ErrorMessage } from "@/components/dashboard/Messages";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { api, ApiError } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import type { Account } from "@/lib/types";
import { type FormErrors, validateCheckout } from "@/lib/validation";

type CheckoutFormProps = { listing: { _id: string; price: number } };

// Loads the profile first, so the name, phone and address are filled in.
export default function CheckoutForm({ listing }: CheckoutFormProps) {
  const { data: account, error, reload } = useApi<Account>("/users/me");

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!account) {
    return (
      <div aria-label="Loading" className="space-y-6">
        <Skeleton className="h-18" />
        <Skeleton className="h-18" />
        <Skeleton className="h-32" />
        <Skeleton className="h-12" />
      </div>
    );
  }
  return <DeliveryFields listing={listing} account={account} />;
}

function DeliveryFields({
  listing,
  account,
}: CheckoutFormProps & { account: Account }) {
  const [values, setValues] = useState({
    name: account.name,
    phone: account.phone ?? "",
    address: account.address ?? "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // The browser's back button can bring this page back exactly as it was, with
  // the "please wait" screen still open. This closes it again.
  useEffect(() => {
    const stopLoading = (event: PageTransitionEvent) => {
      if (event.persisted) setIsLoading(false);
    };
    window.addEventListener("pageshow", stopLoading);
    return () => window.removeEventListener("pageshow", stopLoading);
  }, []);

  // Changes one field and removes its old error.
  const change = (name: keyof typeof values, value: string) => {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const newErrors = validateCheckout(values);
    setErrors(newErrors);
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      document.getElementsByName(firstError)[0]?.focus();
      return;
    }

    // Our server makes the order and asks SSLCommerz for a payment page.
    // We don't send the price, because the server reads it from the database.
    setIsLoading(true);
    try {
      const { url } = await api<{ url: string }>("/payments/checkout", {
        method: "POST",
        body: { listingId: listing._id, ...values },
      });
      window.location.assign(url); // the payment page is another website
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors(error.errors);
        setMessage(error.message);
      }
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Who gets the parcel?"
          name="name"
          autoComplete="name"
          maxLength={60}
          placeholder="Full name"
          value={values.name}
          onChange={(event) => change("name", event.target.value)}
          error={errors.name}
        />
        <FormField
          label="Phone number"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="01712345678"
          value={values.phone}
          onChange={(event) => change("phone", event.target.value)}
          error={errors.phone}
        />
      </div>
      <TextAreaField
        label="Address"
        name="address"
        rows={3}
        maxLength={200}
        autoComplete="street-address"
        placeholder="House 12, Road 5, Dhanmondi, Dhaka"
        value={values.address}
        onChange={(event) => change("address", event.target.value)}
        error={errors.address}
      />
      <FormMessage message={message} />
      <SubmitButton isLoading={isLoading} loadingText="One moment...">
        <Lock className="size-4" />
        Pay {formatMoney(listing.price)}
      </SubmitButton>

      {/* Covers the page while we go to the payment page */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            role="status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center bg-brand px-6 text-center text-brand-foreground"
          >
            <HangingTag stringClass="h-[24vh]" className="w-60 bg-marigold pb-9">
              <p className="font-heading text-3xl font-bold">
                {formatMoney(listing.price)}
              </p>
            </HangingTag>
            <p className="mt-10 font-heading text-3xl font-bold">
              Opening the payment page
            </p>
            <p className="mt-2 text-lg text-brand-foreground/80">
              Please don&apos;t close this window.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
