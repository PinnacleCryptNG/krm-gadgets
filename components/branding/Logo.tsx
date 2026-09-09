import Link from "next/link";

import { logoAssets, site } from "@/data/site";
import { cn } from "@/lib/utils";

export type LogoVariant = "dark" | "light" | "mark";

export type LogoProps = {
  variant?: LogoVariant;
  /** Surface behind a compact mark. Ignored for horizontal lockups. */
  on?: "light" | "dark";
  href?: string | null;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

function resolveSrc(variant: LogoVariant, on: "light" | "dark"): string {
  if (variant === "light") return logoAssets.light;
  if (variant === "dark") return logoAssets.dark;
  return on === "dark" ? logoAssets.markLight : logoAssets.markDark;
}

export function Logo({
  variant = "dark",
  on = "light",
  href = "/",
  className,
  imgClassName,
  priority = false,
}: LogoProps) {
  const isMark = variant === "mark";
  const image = (
    // Brand assets are SVG; native img avoids Next.js raster optimization.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolveSrc(variant, on)}
      alt={site.name}
      width={isMark ? 40 : 203}
      height={40}
      className={cn(
        "max-w-full",
        isMark ? "size-8 sm:size-9" : "h-7 w-auto sm:h-8",
        imgClassName,
      )}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );

  if (href === null) {
    return (
      <span className={cn("inline-flex items-center", className)}>{image}</span>
    );
  }

  return (
    <Link
      href={href}
      className={cn("inline-flex min-h-11 items-center rounded-md", className)}
      aria-label={`${site.name} home`}
    >
      {image}
    </Link>
  );
}
