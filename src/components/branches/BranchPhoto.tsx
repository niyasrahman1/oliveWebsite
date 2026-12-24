import Image from "next/image";

interface BranchPhotoProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

/** Only our own uploads count as photos of a branch, never stock images. */
export function isOwnPhoto(src: string): boolean {
  return src.startsWith("/");
}

/** Fills its (relative) parent; shows the logo until a real photo exists. */
export function BranchPhoto({ src, alt, sizes, priority }: BranchPhotoProps) {
  if (isOwnPhoto(src)) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1C2312] to-[#0E0F0B]">
      <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#5D6E33]">
        <Image
          src="/images/olive-logo.jpg"
          alt=""
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>
      <p className="text-xs text-stone-400">Branch photos coming soon</p>
    </div>
  );
}
