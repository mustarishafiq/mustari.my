import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("selaras");

export default function Page() {
  return <ProductPage slug="selaras" />;
}
