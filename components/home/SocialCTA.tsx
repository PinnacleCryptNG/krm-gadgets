import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { contactCopy, getPublishedSocials } from "@/data/business";
import { homeCopy } from "@/data/home";

export function SocialCTA() {
  const socials = getPublishedSocials();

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
        {socials.length > 0 ? (
          <ul className="mt-8 flex flex-wrap gap-3">
            {socials.map((network) => (
              <li key={network.id}>
                <a
                  href={network.href ?? undefined}
                  className="inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 text-sm font-medium hover:bg-muted"
                >
                  {network.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {contactCopy.socialPlaceholder}
          </p>
        )}
      </Container>
    </section>
  );
}
