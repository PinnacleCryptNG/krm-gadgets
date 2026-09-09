import { site } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="bg-navy text-white">
      <p className="px-[var(--container-px)] py-1.5 text-center text-[0.7rem] font-medium tracking-wide text-white/90 sm:text-xs">
        {site.announcement}
      </p>
    </div>
  );
}
