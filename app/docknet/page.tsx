import { ProductPage, productMetadata } from "@/components/product-page";

export const metadata = productMetadata("docknet");

export default function Page() {
  return <ProductPage slug="docknet" />;
}
