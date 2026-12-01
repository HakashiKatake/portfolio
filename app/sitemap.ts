import type { MetadataRoute } from "next";
import { activities, projectsFor, writing } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = "https://saurabhyadav-portfolio.vercel.app";
  return [
    "/", "/games", "/games/cool", "/software", "/software/cool", "/about", "/events", "/resume", "/blog", "/contact",
    ...projectsFor("games").map(({ href }) => href),
    ...projectsFor("software").map(({ href }) => href),
    ...writing.map(({ slug }) => `/blog/${slug}`),
    ...activities.map(({ slug }) => `/events/${slug}`),
  ].map((route) => ({ url: `${origin}${route}` }));
}
