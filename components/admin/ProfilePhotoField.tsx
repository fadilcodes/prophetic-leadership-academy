import { ProfilePhoto } from "@/components/informasi/ProfilePhoto";

import { inputClass, labelClass } from "./AdminUI";

export function ProfilePhotoField({ value }: { value?: string | null }) {
  return (
    <div className="grid gap-2">
      {value && (
        <div className="relative size-24 overflow-hidden rounded-lg bg-secondary">
          <ProfilePhoto value={value} name="Foto profil saat ini" />
        </div>
      )}
      <label className={labelClass}>
        {value ? "Ganti foto profil" : "Unggah foto profil"}
        <input name="profile_photo" type="file" accept="image/png,image/jpeg,image/webp" className={inputClass} />
        <span className="font-normal text-muted-foreground">PNG, JPG, atau WebP. Maksimal 2 MB.</span>
      </label>
    </div>
  );
}
