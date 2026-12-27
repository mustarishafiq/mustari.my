import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("sahut");

export default function Page() {
  return <ProductPage slug="sahut" />;
}
