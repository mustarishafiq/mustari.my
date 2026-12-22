import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

// Before launch, the noindex tag in layout.tsx keeps pages out of search.
// Crawlers must be allowed in to see it, so nothing is disallowed here.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site.launched ? `${site.url}/sitemap.xml` : undefined,
  };
}
