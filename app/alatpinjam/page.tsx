import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("alatpinjam");

export default function Page() {
  return <ProductPage slug="alatpinjam" />;
}
