import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { homeCopy } from "@/data/home";

export function Hero() {
  const { hero } = homeCopy;

  return (
    <section aria-labelledby="hero-heading" className="border-b border-border bg-background">
      <Container className="grid items-center gap-8 py-10 md:gap-10 md:py-14 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
            {hero.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="font-heading mt-3 text-[clamp(1.75rem,1.1rem+3.2vw,3.25rem)] leading-[1.12] font-bold text-balance"
          >
            {hero.headline}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            {hero.body}
          </p>
          <div className="mt-7 flex w-full max-w-md flex-col gap-3 min-[400px]:flex-row">
            <Button asChild size="lg" className="w-full min-[400px]:w-auto">
              <Link href={hero.primaryCta.href}>{hero.primaryCta.label}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full min-[400px]:w-auto"
            >
              <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Link>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="grid aspect-[6/5] grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-xl bg-surface p-2 sm:gap-3 sm:p-3 lg:aspect-[5/4]">
            {hero.mosaic.map((tile) => (
              <div
                key={tile.src}
                className="relative min-h-0 overflow-hidden rounded-lg bg-white"
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 45vw, 22vw"
                  className={tile.className}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
