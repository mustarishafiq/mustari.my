import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("orderia");

export default function Page() {
  return <ProductPage slug="orderia" />;
}
