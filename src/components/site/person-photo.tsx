import Image from "next/image";

// A lawyer's (or user's) photo from the API, or their initials when none is uploaded yet. API photo URLs are presigned and
// expire within the hour, so they skip the image optimizer (which would cache them under an expiring URL). `className`
// sets the size and shape (e.g. "size-11 rounded-full").
export function PersonPhoto({ name, initials, photoUrl, px, className = "" }: { name: string; initials?: string; photoUrl?: string | null; px: number; className?: string }) {
  if (photoUrl) {
    return <Image src={photoUrl} alt="" width={px} height={px} unoptimized className={`shrink-0 object-cover ${className}`} />;
  }
  const letters = initials ?? name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <span aria-hidden className={`flex shrink-0 items-center justify-center bg-mint font-heading font-bold text-brand ${className}`} style={{ fontSize: Math.round(px * 0.36) }}>
      {letters}
    </span>
  );
}
