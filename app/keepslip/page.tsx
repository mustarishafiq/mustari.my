import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("keepslip");

export default function Page() {
  return <ProductPage slug="keepslip" />;
}
