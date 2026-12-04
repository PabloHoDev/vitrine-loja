import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// robots.txt gerado no build. Com site.indexar desligado (demonstração), pede aos buscadores que não indexem nada.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!site.indexar) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/conferir/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
