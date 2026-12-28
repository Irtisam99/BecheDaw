"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { SubmitButton } from "@/components/auth/FormButtons";
import FormField, { FieldError } from "@/components/auth/FormField";
import FormMessage from "@/components/auth/FormMessage";
import TextAreaField from "@/components/auth/TextAreaField";
import SelectFilter from "@/components/dashboard/SelectFilter";
import ListingCard from "@/components/listings/ListingCard";
import { useApi } from "@/hooks/useApi";
import { api, ApiError } from "@/lib/api";
import type { Category, Listing } from "@/lib/types";
import { uploadPhoto } from "@/lib/upload";
import { type FormErrors, validateListing } from "@/lib/validation";
import ConditionField from "./ConditionField";
import PhotosField, { type ListingPhoto } from "./PhotosField";

type ListingFormProps = { listing?: Listing }; // empty when adding a new one

export default function ListingForm({ listing }: ListingFormProps) {
  const router = useRouter();
  const categories = useApi<Category[]>("/categories");

  const [values, setValues] = useState({
    title: listing?.title ?? "",
    description: listing?.description ?? "",
    categoryId: listing?.categoryId ?? "",
    condition: listing?.condition ?? "",
    price: listing ? String(listing.price) : "",
    location: listing?.location ?? "",
  });
  const [photos, setPhotos] = useState<ListingPhoto[]>(
    (listing?.images ?? []).map((url) => ({ id: url, url }))
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [loadingText, setLoadingText] = useState(""); // empty = not loading

  const category = categories.data?.find(({ _id }) => _id === values.categoryId);

  // Changes one field and removes its old error.
  const change = (name: keyof typeof values, value: string) => {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  // Uploads the new photos. A photo that worked is not uploaded again
  // when the seller presses the button a second time.
  const uploadPhotos = async () => {
    const newPhotos: ListingPhoto[] = await Promise.all(
      photos.map(async (photo) => {
        if (!photo.file) return photo;
        const { url } = await uploadPhoto(photo.file);
        return url ? { id: photo.id, url } : photo;
      })
    );
    setPhotos(newPhotos);
    return newPhotos;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const newErrors = validateListing({
      ...values,
      photos: photos.length,
      hasCategory: Boolean(category),
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setMessage("Some fields still need your attention.");
      return;
    }

    // 1. Upload the photos.
    setLoadingText("Uploading photos...");
    const uploaded = await uploadPhotos();
    if (uploaded.some((photo) => photo.file)) {
      setMessage("Some photos could not be uploaded. Try again.");
      setLoadingText("");
      return;
    }

    // 2. Save the listing.
    setLoadingText("Saving...");
    await api(listing ? `/listings/mine/${listing._id}` : "/listings", {
      method: listing ? "PATCH" : "POST",
      body: {
        ...values,
        price: Number(values.price),
        images: uploaded.map((photo) => photo.url),
      },
    })
      .then(() => {
        toast.success("Saved. An admin checks it before buyers see it.");
        router.push("/dashboard/seller/listings");
      })
      .catch((error: ApiError) => {
        setErrors(error.errors ?? {});
        setMessage(error.message);
        setLoadingText("");
      });
  };

  return (
    <div className="grid items-start gap-6 xl:grid-cols-3">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="min-w-0 space-y-6 rounded-xl border bg-card p-5 sm:p-6 xl:col-span-2"
      >
        <div>
          <h2 className="font-heading text-2xl font-bold">
            {listing ? "Edit your listing" : "What are you selling?"}
          </h2>
          <p className="mt-1 text-muted-foreground">
            {listing
              ? "After saving, an admin checks the listing again."
              : "The more you tell, the faster it sells."}
          </p>
        </div>

        <PhotosField
          photos={photos}
          error={errors.images}
          onChange={(newPhotos, error) => {
            setPhotos(newPhotos);
            setErrors({ ...errors, images: error });
          }}
        />
        <FormField
          label="Title"
          name="title"
          maxLength={80}
          placeholder="Teak study table with 2 drawers"
          value={values.title}
          onChange={(event) => change("title", event.target.value)}
          error={errors.title}
        />
        <TextAreaField
          label="Description"
          name="description"
          rows={5}
          maxLength={2000}
          placeholder="How old is it? Does everything work? Any marks?"
          value={values.description}
          onChange={(event) => change("description", event.target.value)}
          error={errors.description}
        />
        <ConditionField
          value={values.condition}
          error={errors.condition}
          onChange={(condition) => change("condition", condition)}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 font-medium">Category</p>
            <SelectFilter
              label="Category"
              value={category?._id ?? ""}
              onChange={(categoryId) => change("categoryId", categoryId)}
              options={[
                { value: "", name: "Choose a category" },
                ...(categories.data ?? []).map(({ _id, name }) => ({
                  value: _id,
                  name,
                })),
              ]}
              className="w-full [&_select]:h-12"
            />
            <FieldError
              name="categoryId"
              error={errors.categoryId || categories.error}
            />
            {categories.data?.length === 0 && (
              <p className="mt-1.5 text-sm text-muted-foreground">
                There are no categories yet. An admin has to add one first.
              </p>
            )}
          </div>
          <FormField
            label="Price in taka"
            name="price"
            inputMode="numeric"
            placeholder="4500"
            value={values.price}
            // Keep only the numbers, so "4,500" becomes 4500.
            onChange={(event) =>
              change("price", event.target.value.replace(/\D/g, ""))
            }
            error={errors.price}
          />
        </div>

        <FormField
          label="Location"
          name="location"
          maxLength={80}
          placeholder="Mirpur, Dhaka"
          value={values.location}
          onChange={(event) => change("location", event.target.value)}
          error={errors.location}
        />

        <FormMessage message={message} />
        <SubmitButton isLoading={loadingText !== ""} loadingText={loadingText}>
          {listing ? "Save changes" : "Add listing"}
        </SubmitButton>
      </form>

      {/* The card changes while the seller types. "inert" means: only to look at. */}
      <aside className="xl:sticky xl:top-24">
        <h2 className="mb-3 font-heading text-xl font-bold">
          This is what buyers see
        </h2>
        <div inert className="max-w-sm">
          <ListingCard
            listing={{
              _id: "",
              title: values.title || "Your title",
              description: values.description || "Your description",
              images: photos.map((photo) => photo.url),
              price: Number(values.price),
              condition: values.condition || "Condition",
              location: values.location || "Your area",
              category: { name: category?.name ?? "Category" },
            }}
          />
        </div>
      </aside>
    </div>
  );
}
