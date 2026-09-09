import {
  comingSoonLabel,
  contactCopy,
  detailsToBeAdded,
  getContactFields,
  getPublishedSocials,
} from "@/data/business";

export function ContactDetails() {
  const fields = getContactFields();
  const socials = getPublishedSocials();

  return (
    <div className="grid gap-6">
      <ul className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => {
          const live = field.status === "live" && field.value;
          return (
            <li
              key={field.label}
              className="rounded-lg border border-border bg-card p-4"
            >
              <p className="text-xs font-medium tracking-[0.08em] text-muted-foreground uppercase">
                {field.label}
              </p>
              {live && field.href ? (
                <a href={field.href} className="mt-2 block text-sm font-medium hover:text-primary">
                  {field.value}
                </a>
              ) : live ? (
                <p className="mt-2 text-sm font-medium">{field.value}</p>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  <span className="block font-medium text-foreground">{comingSoonLabel}</span>
                  <span className="mt-1 block">{detailsToBeAdded}</span>
                </p>
              )}
            </li>
          );
        })}
      </ul>

      <section className="rounded-lg border border-border bg-card p-4">
        <h2 className="font-heading text-base font-semibold">Social Media</h2>
        {socials.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {socials.map((network) => (
              <li key={network.id}>
                <a
                  href={network.href ?? undefined}
                  className="inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm font-medium hover:bg-muted"
                >
                  {network.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="block font-medium text-foreground">{comingSoonLabel}</span>
            <span className="mt-1 block">{contactCopy.socialPlaceholder}</span>
          </p>
        )}
      </section>
    </div>
  );
}
