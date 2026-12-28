"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

type ThumbProps = { src?: string; className?: string };

// A product or category picture. Shows an icon if there is no picture.
export default function Thumb({ src, className }: ThumbProps) {
  const [brokenSrc, setBrokenSrc] = useState("");

  return (
    <span
      className={cn(
        "relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted text-muted-foreground",
        className
      )}
    >
      {src && src !== brokenSrc ? (
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          referrerPolicy="no-referrer" // Google photos need this
          onError={() => setBrokenSrc(src)}
          className="object-cover"
        />
      ) : (
        <ImageOff className="size-5" />
      )}
    </span>
  );
}
