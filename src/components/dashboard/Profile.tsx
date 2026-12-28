"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { SubmitButton } from "@/components/auth/FormButtons";
import FormField from "@/components/auth/FormField";
import FormMessage from "@/components/auth/FormMessage";
import HangingTag from "@/components/auth/HangingTag";
import PhotoPicker from "@/components/auth/PhotoPicker";
import TextAreaField from "@/components/auth/TextAreaField";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { api, ApiError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/lib/format";
import type { Account } from "@/lib/types";
import { uploadPhoto } from "@/lib/upload";
import { checkPhoto, type FormErrors } from "@/lib/validation";
import { ErrorMessage } from "./Messages";

const phonePattern = /^((\+?88)?01[3-9]\d{8})?$/;

// The profile page of buyers and sellers. It loads the account first.
export default function Profile() {
  const { data, error, reload } = useApi<Account>("/users/me");

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!data) return <Skeleton aria-label="Loading" className="h-150" />;
  return <ProfileForm account={data} />;
}

function ProfileForm({ account }: { account: Account }) {
  const router = useRouter();
  const session = authClient.useSession();
  const isSeller = account.role === "seller";

  const [values, setValues] = useState({
    name: account.name,
    phone: account.phone ?? "",
    address: account.address ?? "",
    businessName: account.businessName ?? "",
    businessDescription: account.businessDescription ?? "",
  });
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState(account.profileImage ?? "");
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const change = (name: keyof typeof values, value: string) => {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const checkForm = () => {
    const newErrors: FormErrors = {};
    if (values.name.trim().length < 2) newErrors.name = "Enter your name";
    if (!phonePattern.test(values.phone.trim())) {
      newErrors.phone = "Enter a number like 01712345678";
    }
    const photoError = photo && checkPhoto(photo); // the old photo can stay
    if (photoError) newErrors.photo = photoError;
    return newErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const newErrors = checkForm();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);

    // 1. Upload the photo, but only if a new one was chosen.
    let profileImage: string | undefined;
    if (photo) {
      const upload = await uploadPhoto(photo);
      if (upload.error) {
        setErrors({ photo: upload.error });
        setIsLoading(false);
        return;
      }
      profileImage = upload.url;
    }

    // 2. Save the profile. Buyers have no business, so leave that out.
    const { name, phone, address, ...business } = values;
    await api("/users/me", {
      method: "PATCH",
      body: { name, phone, address, profileImage, ...(isSeller && business) },
    })
      .then(() => {
        toast.success("Your profile is saved");
        setPhoto(null);
        // The name and photo are also in the header, so load them again.
        router.refresh();
        session.refetch();
      })
      .catch((error: ApiError) => {
        setErrors(error.errors ?? {});
        setMessage(error.message);
      });
    setIsLoading(false);
  };

  return (
    <div className="grid items-start gap-6 xl:grid-cols-3">
      {/* A name tag that changes while you type */}
      <div className="flex flex-col items-center rounded-xl bg-brand px-6 pb-10 text-brand-foreground xl:sticky xl:top-24">
        <HangingTag stringClass="h-20" className="w-60 bg-marigold pb-7">
          <Avatar className="mx-auto size-24">
            <AvatarImage
              src={preview || undefined}
              alt=""
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <AvatarFallback className="bg-brand font-heading text-4xl font-bold text-brand-foreground">
              {values.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <p className="mt-3 font-heading text-2xl leading-tight font-bold wrap-anywhere">
            {values.name || "Your name"}
          </p>
          <p className="mt-1">
            {isSeller ? values.businessName || "Seller" : "Buyer"}
          </p>
        </HangingTag>
        <p className="mt-6 text-center text-brand-foreground/80 wrap-anywhere">
          {account.email}
        </p>
        <p className="text-brand-foreground/80">
          Member since {formatDate(account.createdAt)}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="min-w-0 space-y-8 rounded-xl border bg-card p-5 sm:p-6 xl:col-span-2"
      >
        <section className="space-y-5">
          <h2 className="font-heading text-xl font-bold">About you</h2>
          <PhotoPicker
            preview={preview}
            error={errors.photo}
            onChange={(newPhoto) => {
              setPhoto(newPhoto);
              setPreview(URL.createObjectURL(newPhoto));
              setErrors({ ...errors, photo: "" });
            }}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              label="Name"
              name="name"
              autoComplete="name"
              maxLength={60}
              value={values.name}
              onChange={(event) => change("name", event.target.value)}
              error={errors.name}
            />
            <FormField
              label="Phone"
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
            rows={2}
            maxLength={200}
            autoComplete="street-address"
            placeholder="House 12, Road 5, Dhanmondi, Dhaka"
            value={values.address}
            onChange={(event) => change("address", event.target.value)}
            error={errors.address}
          />
        </section>

        {isSeller && (
          <section className="space-y-5 border-t pt-7">
            <h2 className="font-heading text-xl font-bold">Your business</h2>
            <FormField
              label="Business name"
              name="businessName"
              maxLength={60}
              placeholder="Karim's Second Hand"
              value={values.businessName}
              onChange={(event) => change("businessName", event.target.value)}
              error={errors.businessName}
            />
            <TextAreaField
              label="Business description"
              name="businessDescription"
              rows={4}
              maxLength={500}
              placeholder="What do you sell, and why can buyers trust you?"
              value={values.businessDescription}
              onChange={(event) =>
                change("businessDescription", event.target.value)
              }
              error={errors.businessDescription}
            />
          </section>
        )}

        <FormMessage message={message} />
        <SubmitButton isLoading={isLoading} loadingText="Saving...">
          Save profile
        </SubmitButton>
      </form>
    </div>
  );
}
