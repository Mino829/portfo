import { works } from "../data/works.js";
import { siteContent } from "../data/site.js";
import { routeForWork } from "./routes.js";
import { DEFAULT_OG_IMAGE, absoluteUrl } from "./site.js";

// Social cards cannot render SVG, so only raster thumbnails become og:image.
const SOCIAL_IMAGE = /\.(?:jpe?g|png|webp)$/i;

export function routeMetadata(pathname) {
  const identity = siteContent["site.identity"];
  const work = works.find((item) => routeForWork(item) === pathname);
  const title =
    work?.title ||
    (pathname === "/"
      ? identity.detail
      : {
          "/work": "Work Index",
          "/writing": "Writing",
          "/about": "About",
          "/lab": "Lab",
        }[pathname] || "Not Found");
  const image =
    work?.thumbnail && SOCIAL_IMAGE.test(work.thumbnail)
      ? work.thumbnail
      : DEFAULT_OG_IMAGE;
  return {
    title: title ? `${title} — ${identity.heading}` : identity.heading,
    description: work?.summary || identity.text,
    url: absoluteUrl(pathname),
    image: absoluteUrl(image),
    type: work ? "article" : "website",
  };
}
