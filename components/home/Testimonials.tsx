import { Star } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { homeCopy } from "@/data/home";
import type { DemoTestimonial } from "@/data/types";

export type TestimonialsProps = {
  items: DemoTestimonial[];
};

export function Testimonials({ items }: TestimonialsProps) {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-surface"
    >
      <Container className="py-12 md:py-16 lg:py-20">
        <SectionHeading
          id="reviews-heading"
          title={homeCopy.testimonials.title}
          description={homeCopy.testimonials.description}
        />
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex min-w-0 flex-col rounded-lg border border-border bg-card p-5"
            >
              <p className="sr-only">{item.rating} out of 5 stars, demo quote</p>
              <div className="flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={
                      index < item.rating
                        ? "size-4 fill-primary text-primary"
                        : "size-4 text-border"
                    }
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-pretty">
                “{item.quote}”
              </blockquote>
              <p className="mt-4 text-sm font-medium">
                {item.name}
                {item.location ? (
                  <span className="font-normal text-muted-foreground">
                    {" "}
                    · {item.location}
                  </span>
                ) : null}
              </p>
              <p className="mt-1 text-[0.65rem] font-medium tracking-wide text-muted-foreground uppercase">
                Demo quote
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
