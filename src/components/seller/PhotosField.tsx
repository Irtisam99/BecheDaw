"use client";

import { AnimatePresence, motion } from "motion/react";
import { ImagePlus, X } from "lucide-react";
import { FieldError } from "@/components/auth/FormField";
import Thumb from "@/components/dashboard/Thumb";
import { checkPhoto } from "@/lib/validation";

export const maxPhotos = 5;

// "file" is only there until the photo is uploaded.
export type ListingPhoto = { id: string; url: string; file?: File };

type PhotosFieldProps = {
  photos: ListingPhoto[];
  error?: string;
  onChange: (photos: ListingPhoto[], error: string) => void;
};

// Up to 5 photos. The first one is the cover that buyers see in the list.
export default function PhotosField({ photos, error, onChange }: PhotosFieldProps) {
  const handleFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = ""; // so the same photo can be chosen again

    const goodFiles = files.filter((file) => !checkPhoto(file));
    const newPhotos = [
      ...photos,
      ...goodFiles.map((file) => ({
        id: crypto.randomUUID(),
        url: URL.createObjectURL(file),
        file,
      })),
    ];

    let newError = "";
    if (goodFiles.length < files.length) {
      newError = "Some photos were left out. Use images smaller than 4 MB.";
    } else if (newPhotos.length > maxPhotos) {
      newError = `You can add ${maxPhotos} photos, so the last ones were left out.`;
    }
    onChange(newPhotos.slice(0, maxPhotos), newError);
  };

  const makeCover = (photo: ListingPhoto) =>
    onChange([photo, ...photos.filter((item) => item.id !== photo.id)], "");

  const remove = (photo: ListingPhoto) =>
    onChange(
      photos.filter((item) => item.id !== photo.id),
      ""
    );

  return (
    <fieldset aria-describedby={error ? "images-error" : undefined}>
      <legend className="font-medium">Photos</legend>
      <p className="text-sm text-muted-foreground">
        Up to {maxPhotos}. Click a photo to make it the cover.
      </p>

      <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
        <AnimatePresence mode="popLayout">
          {photos.map((photo, index) => (
            <motion.li
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="relative aspect-square"
            >
              <button
                type="button"
                onClick={() => makeCover(photo)}
                aria-label={
                  index === 0
                    ? "Cover photo"
                    : `Make photo ${index + 1} the cover`
                }
                className="size-full cursor-pointer rounded-xl outline-offset-2 outline-ring focus-visible:outline-2"
              >
                <Thumb src={photo.url} className="size-full rounded-xl" />
              </button>
              {index === 0 && (
                <span className="tag-left pointer-events-none absolute bottom-2 left-0 bg-marigold py-0.5 pr-2.5 pl-5 text-sm font-medium text-marigold-foreground [--tag-point:10px]">
                  Cover
                </span>
              )}
              <button
                type="button"
                onClick={() => remove(photo)}
                aria-label={`Remove photo ${index + 1}`}
                className="absolute -top-2 -right-2 grid size-8 cursor-pointer place-items-center rounded-full border bg-card outline-ring transition-colors hover:bg-destructive hover:text-white focus-visible:outline-2"
              >
                <X className="size-4" />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>

        {photos.length < maxPhotos && (
          <motion.li layout className="aspect-square">
            <label className="grid size-full cursor-pointer place-items-center rounded-xl border-2 border-dashed text-muted-foreground outline-offset-2 outline-ring transition-colors hover:border-primary hover:text-primary has-focus-visible:outline-2">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFiles}
                aria-label="Add photos"
                className="sr-only"
              />
              <ImagePlus className="size-7" />
            </label>
          </motion.li>
        )}
      </ul>
      <FieldError name="images" error={error} />
    </fieldset>
  );
}
