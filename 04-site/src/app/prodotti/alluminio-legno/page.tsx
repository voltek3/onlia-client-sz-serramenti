import type { Metadata } from "next";
import { ProductLineTemplate } from "@/components/ProductLineTemplate";
import { PRODUCT_LINES } from "@/data/site-data";

const line = PRODUCT_LINES.find((l) => l.slug === "alluminio-legno")!;

export const metadata: Metadata = {
  title: line.seoTitle,
  description: line.seoDescription,
  alternates: { canonical: line.route },
  openGraph: {
    title: line.seoTitle,
    description: line.seoDescription,
    url: line.route,
    images: [{ url: line.imgDesktop, width: 1600, height: 1200, alt: line.imgAlt }],
  },
};

export default function Page() {
  return <ProductLineTemplate line={line} />;
}
