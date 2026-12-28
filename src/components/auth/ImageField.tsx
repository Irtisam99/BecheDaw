"use client";

import { ImagePlus } from "lucide-react";
import Thumb from "@/components/dashboard/Thumb";
import { FieldError } from "./FormField";

type ImageFieldProps = {
  name: string;
  text: string; // what to add, like "Add an image, up to 4 MB"
  preview: string; // the address of the chosen image, or ""
  error?: string;
  onChange: (image: File) => void;
};

// A big box to choose one image
export default function ImageField({
  name,
  text,
  preview,
  error,
  onChange,
}: ImageFieldProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const image = event.target.files?.[0];
    if (image) onChange(image);
  };

  return (
    <div>
      <label className="group relative block cursor-pointer rounded-xl outline-offset-2 outline-ring has-focus-visible:outline-2">
        <input
          type="file"
          name={name}
          accept="image/*"
          onChange={handleChange}
          aria-describedby={error ? `${name}-error` : undefined}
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
          {preview ? "Change image" : text}
        </span>
      </label>
      <FieldError name={name} error={error} />
    </div>
  );
}
