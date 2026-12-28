"use client";

import { useState } from "react";
import { ImagePlus } from "lucide-react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/auth/FormButtons";
import FormField, { FieldError } from "@/components/auth/FormField";
import FormMessage from "@/components/auth/FormMessage";
import Thumb from "@/components/dashboard/Thumb";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { api, ApiError } from "@/lib/api";
import type { Category } from "@/lib/types";
import { uploadPhoto } from "@/lib/upload";
import { checkPhoto, type FormErrors } from "@/lib/validation";

type CategoryDialogProps = {
  category?: Category; // empty when adding a new one
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
};

export default function CategoryDialog({
  category,
  isOpen,
  onClose,
  onSaved,
}: CategoryDialogProps) {
  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState(category?.image ?? "");
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handlePhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newPhoto = event.target.files?.[0];
    if (!newPhoto) return;

    setPhoto(newPhoto);
    setPreview(URL.createObjectURL(newPhoto));
    setErrors({ ...errors, image: "" });
  };

  const checkForm = () => {
    const newErrors: FormErrors = {};
    if (name.trim().length < 2) newErrors.name = "Use at least 2 letters";
    if (description.trim().length < 10) {
      newErrors.description = "Use at least 10 letters";
    }

    // When editing, the old image can stay.
    if (photo) {
      const photoError = checkPhoto(photo);
      if (photoError) newErrors.image = photoError;
    } else if (!category) {
      newErrors.image = "Add an image";
    }
    return newErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const newErrors = checkForm();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);

    // 1. Upload the image, but only if a new one was chosen.
    let image = category?.image;
    if (photo) {
      const upload = await uploadPhoto(photo);
      if (upload.error) {
        setErrors({ image: upload.error });
        setIsLoading(false);
        return;
      }
      image = upload.url;
    }

    // 2. Save the category.
    await api(category ? `/categories/${category._id}` : "/categories", {
      method: category ? "PATCH" : "POST",
      body: { name, description, image },
    })
      .then(() => {
        toast.success(category ? "Category saved" : `${name.trim()} was added`);
        onSaved();
        onClose();
      })
      .catch((error: ApiError) => {
        setErrors(error.errors ?? {});
        setMessage(error.message);
      });
    setIsLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 text-base sm:max-w-lg!">
        <DialogTitle className="text-2xl font-bold">
          {category ? "Edit category" : "Add a category"}
        </DialogTitle>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label className="group relative block cursor-pointer rounded-xl outline-offset-2 outline-ring has-focus-visible:outline-2">
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handlePhoto}
                className="sr-only"
              />
              {preview ? (
                <Thumb src={preview} className="h-44 w-full rounded-xl" />
              ) : (
                <span className="grid h-44 w-full place-items-center rounded-xl border-2 border-dashed text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                  <ImagePlus className="size-8" />
                </span>
              )}
              <span className="mt-2 block font-medium">
                {preview ? "Change image" : "Add an image, up to 4 MB"}
              </span>
            </label>
            <FieldError name="image" error={errors.image} />
          </div>

          <FormField
            label="Name"
            name="name"
            placeholder="Electronics"
            maxLength={50}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setErrors({ ...errors, name: "" });
            }}
            error={errors.name}
          />

          <div>
            <label htmlFor="description" className="font-medium">
              Description
            </label>
            <Textarea
              id="description"
              rows={3}
              maxLength={300}
              placeholder="Phones, laptops, cameras and more"
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                setErrors({ ...errors, description: "" });
              }}
              aria-invalid={errors.description ? true : undefined}
              aria-describedby={
                errors.description ? "description-error" : undefined
              }
              className="mt-1.5 bg-card px-4 py-3 md:text-base"
            />
            <FieldError name="description" error={errors.description} />
          </div>

          <FormMessage message={message} />
          <SubmitButton isLoading={isLoading} loadingText="Saving...">
            {category ? "Save changes" : "Add category"}
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
