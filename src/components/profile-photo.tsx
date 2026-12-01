"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type ProfilePhotoProps = {
  name: string;
  src?: string;
};

export function ProfilePhoto({ name, src = "/d52b7765-85e5-4e1d-8571-4d2a7d0d7d01.jpg" }: ProfilePhotoProps) {
  const [hasError, setHasError] = useState(false);

  const initials = useMemo(() => {
    const words = name.trim().split(/\s+/).filter(Boolean);
    return words.slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  }, [name]);

  if (hasError) {
    return <div className="portrait-placeholder">{initials || "KM"}</div>;
  }

  return (
    <Image
      src={src}
      alt={name}
      width={1155}
      height={1600}
      sizes="(max-width: 900px) 220px, 300px"
      className="portrait-image"
      onError={() => setHasError(true)}
      preload
    />
  );
}
