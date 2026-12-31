import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("asetra");

export default function Page() {
  return <ProductPage slug="asetra" />;
}
