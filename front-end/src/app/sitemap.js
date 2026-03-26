import { siteConfig } from "@/lib/seo";

const routes = [
  "",
  "/main/about",
  "/main/council/iic-structure",
  "/main/council/student-coordinators",
  "/main/events/upcoming",
  "/main/events/past",
  "/main/innovation/startups",
  "/main/innovation/industry",
  "/main/collaborations",
  "/main/innovation-conclave",
  "/main/announcement",
  "/main/gallery",
  "/main/contact",
];

export default function sitemap() {
  const now = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}

