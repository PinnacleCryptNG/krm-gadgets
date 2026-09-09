import { CategoryCard } from "@/components/commerce/CategoryCard";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { homeCopy } from "@/data/home";
import type { Category } from "@/data/types";

export type CategorySectionProps = {
  categories: Category[];
};

export function CategorySection({ categories }: CategorySectionProps) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="bg-background"
    >
      <Container className="py-12 md:py-16 lg:py-20">
        <SectionHeading
          id="categories-heading"
          title={homeCopy.categories.title}
          description={homeCopy.categories.description}
        />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug} className="min-w-0">
              <CategoryCard category={category} layout="tile" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
