"use client";

import { ImageOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type PropertyImageProps = {
  alt: string;
  priority?: boolean;
  src: string;
};

export function PropertyImage({ alt, priority = false, src }: PropertyImageProps) {
  const [imageState, setImageState] = useState<{ src: string; status: "loading" | "loaded" | "failed" }>({
    src,
    status: "loading",
  });
  const status = imageState.src === src ? imageState.status : "loading";

  if (status === "failed") {
    return (
      <div
        role="img"
        aria-label={`${alt}. Photo unavailable.`}
        className="absolute inset-0 grid place-items-center bg-[#EAF2FF] px-4 text-center text-[#001B50]"
      >
        <span className="flex flex-col items-center gap-2 text-sm font-semibold">
          <ImageOff aria-hidden="true" className="size-7 text-[#0044A1]" />
          Photo unavailable
        </span>
      </div>
    );
  }

  return (
    <>
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#EAF2FF] transition-opacity duration-500 ${
          status === "loaded" ? "opacity-0" : "animate-pulse opacity-100"
        }`}
      />
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        onLoad={() => setImageState({ src, status: "loaded" })}
        onError={() => setImageState({ src, status: "failed" })}
        className={`object-cover transition duration-500 group-hover:scale-[1.03] ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
