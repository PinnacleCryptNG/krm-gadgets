import { getContactFields, getPublishedSocials } from "@/data/business";
import { placeholders } from "@/data/notices";

export function ContactDetails() {
  const fields = getContactFields();
  const socials = getPublishedSocials();

  return (
    <div className="grid gap-6">
      <ul className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <li
            key={field.id}
            className="rounded-lg border border-border bg-card p-4"
          >
            <p className="text-xs font-medium tracking-[0.08em] text-muted-foreground uppercase">
              {field.label}
            </p>
            {field.href ? (
              <a
                href={field.href}
                className="mt-2 block text-sm font-medium hover:text-primary"
                {...(field.id === "whatsapp"
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {field.display}
              </a>
            ) : (
              <p className="mt-2 text-sm font-medium text-foreground/80">{field.display}</p>
            )}
          </li>
        ))}
      </ul>

      {socials.length > 0 ? (
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="font-heading text-base font-semibold">Social Media</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {socials.map((network) => (
              <li key={network.id}>
                <a
                  href={network.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm font-medium hover:bg-muted"
                >
                  {network.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="text-xs text-muted-foreground/80">{placeholders.socialLinks}</p>
      )}
    </div>
  );
}
