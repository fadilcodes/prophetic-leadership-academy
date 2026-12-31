"use client";

import { useRef, useState } from "react";

import { ProfilePhoto } from "./ProfilePhoto";
import type { UstadzProfile } from "@/types/database";

type Profile = Pick<UstadzProfile, "id" | "name" | "title" | "photo_url" | "bio" | "expertise_tags">;

export function UstadzDirectory({ profiles }: { profiles: Profile[] }) {
  const [selected, setSelected] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const expertise = [...new Set(profiles.flatMap((profile) => profile.expertise_tags.filter(Boolean)))]
    .sort((a, b) => a.localeCompare(b, "id"));
  const visible = selected ? profiles.filter((profile) => profile.expertise_tags.includes(selected)) : profiles;

  return (
    <>
      <div role="group" aria-label="Filter bidang keahlian" className="mt-8 flex flex-wrap justify-center gap-2">
        {["", ...expertise].map((tag) => (
          <button
            type="button"
            key={tag}
            aria-pressed={selected === tag}
            onClick={() => setSelected(tag)}
            className="min-h-11 rounded-full border px-4 text-sm font-semibold text-primary hover:border-accent aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {tag || "Semua keahlian"}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} profil ditampilkan</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((profile) => {

          return (
            <article key={profile.id} className="flex flex-col overflow-hidden rounded-2xl border bg-card">
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <ProfilePhoto value={profile.photo_url} name={profile.name} />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h2 className="text-2xl leading-tight">{profile.name}</h2>
                <p className="mt-2 text-sm font-semibold text-primary">{profile.title}</p>
                <p className="mt-4 mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{profile.bio}</p>
                <ul aria-label="Bidang keahlian" className="mt-auto flex flex-wrap gap-2">
                  {[...new Set(profile.expertise_tags)].filter(Boolean).map((tag) => (
                    <li key={tag} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-primary">{tag}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`Lihat selengkapnya tentang ${profile.name}`}
                  onClick={() => {
                    setActiveProfile(profile);
                    dialog.current?.showModal();
                  }}
                  className="mt-4 min-h-11 self-start rounded-lg border px-3 text-sm font-semibold text-primary hover:bg-secondary"
                >
                  Lihat selengkapnya
                </button>
              </div>
            </article>
          );
        })}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="educator-profile-name"
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl border bg-card p-6 text-foreground backdrop:bg-black/50"
      >
        <form method="dialog" className="mb-4 flex justify-end">
          <button className="min-h-11 rounded-lg border px-3 text-sm font-semibold text-primary hover:bg-secondary">Tutup</button>
        </form>
        <h2 id="educator-profile-name" className="text-2xl">{activeProfile?.name}</h2>
        <p className="mt-2 text-sm font-semibold text-primary">{activeProfile?.title}</p>
        <p className="mt-4 whitespace-pre-line break-words text-sm leading-relaxed text-muted-foreground">{activeProfile?.bio}</p>
      </dialog>
    </>
  );
}
