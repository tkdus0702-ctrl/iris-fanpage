import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://iris-fanpage.vercel.app";

  const pages = [
    { path: "", priority: 1.0 },
    { path: "/wiki", priority: 0.9 },
    { path: "/covers", priority: 0.9 },
    { path: "/shorts", priority: 0.8 },
    { path: "/notice", priority: 0.8 },
    { path: "/statistics", priority: 0.7 },
  ];

  const members = [
    "ira",
    "sangchu",
    "seon",
    "rubit",
    "sebek",
  ];

  return [
    ...pages.map((page) => ({
      url: `${baseUrl}${page.path}`,
      changeFrequency: "daily" as const,
      priority: page.priority,
    })),

    ...members.map((member) => ({
      url: `${baseUrl}/wiki/members/${member}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}