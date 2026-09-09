import Link from "next/link";

import { Logo } from "@/components/branding/Logo";
import { Container } from "@/components/layout/Container";
import { homeCopy } from "@/data/home";
import { footerNav, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-white">
      <Container className="py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-10 min-[480px]:grid-cols-2 lg:grid-cols-4">
          <div className="min-[480px]:col-span-2 lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              {site.tagline} {site.footerBlurb}
            </p>
          </div>

          <FooterColumn title="Shop" items={footerNav.shop} />
          <FooterColumn title="Support" items={footerNav.help} />
          <FooterColumn title="Company" items={footerNav.company} />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/65 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p>{site.location.placeholder}</p>
            <p>{site.support.placeholder}</p>
            <p>{homeCopy.social.placeholderNote}</p>
          </div>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="font-heading text-sm font-semibold tracking-wide text-white">
        {title}
      </p>
      <ul className="mt-3 space-y-1">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="inline-flex min-h-10 items-center text-sm text-white/70 hover:text-white"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
