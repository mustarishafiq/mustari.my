import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("padanbank");

export default function Page() {
  return <ProductPage slug="padanbank" />;
}
