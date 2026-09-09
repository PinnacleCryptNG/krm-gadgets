import { Container } from "@/components/layout/Container";
import { TrustSignals } from "@/components/trust/TrustSignals";

export function TrustStrip() {
  return (
    <section aria-label="Store information still to be confirmed" className="border-b border-border bg-surface">
      <Container className="py-8 sm:py-10">
        <TrustSignals />
      </Container>
    </section>
  );
}
