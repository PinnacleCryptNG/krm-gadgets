import type { Metadata } from "next";

import { ProductBreadcrumb } from "@/components/product/ProductBreadcrumb";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductNotFound } from "@/components/product/ProductNotFound";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { Container } from "@/components/layout/Container";
import { site } from "@/data/site";
import {
  getCatalogProductBySlug,
  getCatalogProducts,
  getCategoryBySlug,
  getProductImageAlt,
} from "@/lib/commerce";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getCatalogProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getCatalogProductBySlug(slug);

  if (!product) {
    return {
      title: {
        absolute: `Product not found | ${site.name}`,
      },
      description: "The gadget you're looking for isn't available.",
      robots: { index: false, follow: false },
    };
  }

  const title = `${product.name} | ${site.name}`;
  const imageAlt = getProductImageAlt(product, 0);

  return {
    title: { absolute: title },
    description: product.description,
    openGraph: {
      title,
      description: product.description,
      type: "website",
      url: `${site.url}/product/${product.slug}`,
      images: [
        {
          url: product.images[0] ?? product.thumbnail,
          alt: imageAlt,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getCatalogProductBySlug(slug);

  if (!product) {
    return <ProductNotFound />;
  }

  const category = getCategoryBySlug(product.category);

  return (
    <Container size="wide" className="py-8 md:py-10 lg:py-12">
      <ProductBreadcrumb product={product} category={category} />
      <div className="mt-6 grid min-w-0 grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(20rem,0.92fr)] lg:gap-12 xl:gap-16">
        <ProductGallery product={product} />
        <ProductInfo product={product} />
      </div>
      <ProductDetails product={product} />
      <RelatedProducts product={product} />
    </Container>
  );
}
