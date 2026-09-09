import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { getPublishedSocials } from "@/data/business";
import { homeCopy } from "@/data/home";

export function SocialCTA() {
  const socials = getPublishedSocials();

  if (socials.length === 0) {
    return null;
  }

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
        <ul className="mt-8 flex flex-wrap gap-3">
          {socials.map((network) => (
            <li key={network.id}>
              <a
                href={network.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 text-sm font-medium hover:bg-muted"
              >
                {network.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
