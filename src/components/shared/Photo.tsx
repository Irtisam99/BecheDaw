"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

// Next.js can make pictures from these websites smaller (see next.config.ts).
const knownHosts = ["https://images.unsplash.com/", "https://i.ibb.co/"];

type PhotoProps = {
  src?: string;
  alt: string;
  sizes: string; // how wide the picture is on the screen
  className?: string;
  isFirst?: boolean; // true for a picture you see right when the page opens
};

// Fills its parent, so the parent needs "relative" and a size.
export default function Photo({
  src,
  alt,
  sizes,
  className,
  isFirst = false,
}: PhotoProps) {
  const [brokenSrc, setBrokenSrc] = useState("");

  if (!src || src === brokenSrc) {
    return (
      <span className="absolute inset-0 grid place-items-center bg-muted text-muted-foreground">
        <ImageOff className="size-8" />
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={isFirst}
      unoptimized={!knownHosts.some((host) => src.startsWith(host))}
      onError={() => setBrokenSrc(src)}
      className={cn("object-cover", className)}
    />
  );
}
