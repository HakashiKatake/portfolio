import type { MetadataRoute } from "next";
import { activities, projectsFor, writing } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = "https://saurabhyadav-portfolio.vercel.app";
  return [
    "/", "/games", "/software", "/about", "/events", "/resume", "/writing", "/contact",
    ...projectsFor("games").map(({ href }) => href),
    ...projectsFor("software").map(({ href }) => href),
    ...writing.map(({ slug }) => `/writing/${slug}`),
    ...activities.map(({ slug }) => `/events/${slug}`),
  ].map((route) => ({ url: `${origin}${route}` }));
}
