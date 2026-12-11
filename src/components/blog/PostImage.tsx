import { Braces } from "lucide-react";

export function postImageUrl(value: string | null): string | undefined {
  try {
    const url = new URL(value ?? "");
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return undefined;
  }
}

export default function PostImage({
  url,
  alt,
  className,
  priority = false,
}: {
  url: string | null;
  alt: string;
  className: string;
  priority?: boolean;
}) {
  const src = postImageUrl(url);

  return (
    <div className={`relative overflow-hidden bg-ink-850 ${className}`}>
      {src ? (
        // Hygraph stores full image URLs, including hosts outside remotePatterns.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-linear-to-br from-brand-900/30 to-ink-950 text-brand-400/45"
        >
          <Braces className="size-10" />
        </div>
      )}
    </div>
  );
}
