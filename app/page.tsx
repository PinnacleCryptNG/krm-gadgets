import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CategorySection } from "@/components/home/CategorySection";
import { DealsSection } from "@/components/home/DealsSection";
import { Hero } from "@/components/home/Hero";
import { SocialCTA } from "@/components/home/SocialCTA";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhyKRM } from "@/components/home/WhyKRM";
import { SupportCTA } from "@/components/support/SupportCTA";
import { Container } from "@/components/layout/Container";
import {
  getCategories,
  getDealProducts,
  getFeaturedProducts,
} from "@/lib/commerce";

export default function Page() {
  const categories = getCategories();
  const featured = getFeaturedProducts();
  const deals = getDealProducts();

  return (
    <>
      <Hero />
      <TrustStrip />
      <CategorySection categories={categories} />
      <FeaturedProducts products={featured} />
      <DealsSection products={deals} />
      <WhyKRM />
      <Container className="py-12 md:py-16">
        <SupportCTA />
      </Container>
      <SocialCTA />
    </>
  );
}
