import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { homeCopy } from "@/data/home";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.5 3h2.2c.2 1.9 1.4 3.5 3.3 4.1v2.2c-1.2 0-2.3-.4-3.3-1v6.4c0 3.4-2.8 6.2-6.3 6.2S4 18.1 4 14.7 6.9 8.5 10.4 8.5c.3 0 .7 0 1 .1v2.4c-.3-.1-.7-.2-1-.2-2.2 0-4 1.8-4 3.9s1.8 3.9 4 3.9 4-1.8 4-3.9V3Z"
      />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1Z"
      />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.7 10.3 21 3h-1.7l-5.5 6.3L9.5 3H4l6.6 9.6L4 21h1.7l6-6.9L14.5 21H20l-5.3-10.7Zm-2.1 2.4-.7-1L6.3 4.2h2.4l4.4 6.3.7 1 5.8 8.3h-2.4l-4.6-6.1Z"
      />
    </svg>
  );
}

const icons = {
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  facebook: FacebookIcon,
  x: XIcon,
} as const;

const socialClass =
  "flex min-h-14 min-w-0 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium";

export function SocialCTA() {
  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="bg-background"
    >
      <Container className="py-12 md:py-16 lg:py-20">
        <SectionHeading
          id="connect-heading"
          title={homeCopy.social.title}
          description={homeCopy.social.description}
        />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {site.social.map((network) => {
            const Icon = icons[network.id];
            const connected = Boolean(network.href);
            return (
              <li key={network.id} className="min-w-0">
                {connected ? (
                  <a href={network.href ?? undefined} className={socialClass}>
                    <Icon className="size-5 shrink-0" />
                    {network.label}
                  </a>
                ) : (
                  <span
                    className={cn(socialClass, "cursor-not-allowed opacity-70")}
                    aria-disabled="true"
                    title={homeCopy.social.placeholderNote}
                  >
                    <Icon className="size-5 shrink-0" />
                    <span className="min-w-0 truncate">{network.label}</span>
                    <span className="text-[0.65rem] font-medium tracking-wide text-muted-foreground uppercase">
                      Soon
                    </span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-muted-foreground">
          {homeCopy.social.placeholderNote}
        </p>
      </Container>
    </section>
  );
}
