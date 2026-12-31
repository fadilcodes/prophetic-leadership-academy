"use client";

import { UserRound } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { getProfilePhotoUrl } from "@/lib/public-url";

export function ProfilePhoto({ value, name }: { value: unknown; name: string }) {
  const source = getProfilePhotoUrl(value);
  const [failed, setFailed] = useState<string | null>(null);

  return source && failed !== source ? (
    <Image src={source} alt={name} fill sizes="(max-width: 640px) 100vw, 400px" unoptimized
      onError={() => setFailed(source)} className="object-cover object-[center_39%]" />
  ) : (
    <div className="grid size-full place-items-center text-primary/60">
      <UserRound aria-hidden="true" className="size-1/3 max-w-20" strokeWidth={1.2} />
    </div>
  );
}
