import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://ahmadthahir.com/", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: "https://ahmadthahir.com/websites", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];
}
