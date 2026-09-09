import { demoNotices, type DemoNoticeId } from "@/data/notices";
import { cn } from "@/lib/utils";

export type DemoNoticeVariant = "subtle" | "inline" | "footer";

export type DemoNoticeProps = {
  id: DemoNoticeId;
  variant?: DemoNoticeVariant;
  className?: string;
};

const variantClass: Record<DemoNoticeVariant, string> = {
  subtle: "text-[11px] leading-relaxed text-muted-foreground/80",
  inline: "text-xs leading-relaxed text-muted-foreground",
  footer: "text-[11px] leading-relaxed text-white/40",
};

/**
 * Small, reusable disclosure for provisional demo information.
 * Copy lives in `data/notices.ts` — do not hardcode notice text in pages.
 */
export function DemoNotice({ id, variant = "subtle", className }: DemoNoticeProps) {
  return (
    <p className={cn(variantClass[variant], className)}>{demoNotices[id]}</p>
  );
}
