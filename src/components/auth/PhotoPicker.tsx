"use client";

import { Camera } from "lucide-react";
import Thumb from "@/components/dashboard/Thumb";
import { cn } from "@/lib/utils";
import { FieldError } from "./FormField";

type PhotoPickerProps = {
  preview: string; // the address of the chosen photo, or ""
  error?: string;
  onChange: (photo: File) => void;
};

export default function PhotoPicker({
  preview,
  error,
  onChange,
}: PhotoPickerProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const photo = event.target.files?.[0];
    if (photo) onChange(photo);
  };

  return (
    <div>
      <label className="group flex w-fit cursor-pointer items-center gap-4 rounded-lg outline-offset-4 outline-ring has-focus-visible:outline-2">
        <input
          type="file"
          name="photo"
          accept="image/*"
          onChange={handleChange}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "photo-error" : undefined}
          className="sr-only"
        />

        <span
          className={cn(
            "relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-dashed bg-card text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary",
            preview && "border-solid",
            error && "border-destructive"
          )}
        >
          {preview ? (
            <Thumb src={preview} className="size-full rounded-full" />
          ) : (
            <Camera className="size-6" />
          )}
        </span>

        <span>
          <span className="block font-medium">Profile photo</span>
          <span className="block text-sm text-muted-foreground">
            {preview ? "Change photo" : "Add a photo, up to 4 MB"}
          </span>
        </span>
      </label>
      <FieldError name="photo" error={error} />
    </div>
  );
}
