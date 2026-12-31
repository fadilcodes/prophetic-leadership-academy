export function getPublicImageUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (/^\/(?![/\\])/.test(value) && !value.includes("\\")) return value;
  return getHttpsUrl(value);
}

export function getHttpsUrl(value: unknown): string | null {
  if (typeof value !== "string" || !/^https:\/\//i.test(value) || !URL.canParse(value)) return null;
  const url = new URL(value);
  return !url.username && !url.password ? url.href : null;
}

export function getProfilePhotoUrl(value: unknown): string | null {
  const source = getPublicImageUrl(value);
  if (!source || source.startsWith("/")) return source;

  const url = new URL(source);
  if (url.origin !== "https://drive.google.com") return source;

  const fileId = url.pathname.match(/^\/file\/d\/([\w-]+)\/view\/?$/)?.[1];
  if (!fileId) return source;

  const thumbnail = new URL("/thumbnail", url.origin);
  thumbnail.searchParams.set("id", fileId);
  thumbnail.searchParams.set("sz", "w800");
  const resourceKey = url.searchParams.get("resourcekey");
  if (resourceKey) thumbnail.searchParams.set("resourcekey", resourceKey);
  return thumbnail.href;
}
