import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { works } from "./data/works.js";
import { routeForWork } from "./lib/routes.js";
import { routeMetadata } from "./lib/metadata.js";
import { absoluteUrl } from "./lib/site.js";
import { labWorks } from "./pages.jsx";

export const routes = [
  "/",
  "/work",
  "/about",
  "/lab",
  ...works.map(routeForWork),
];

// The Lab page is only linked (and worth indexing) once it has entries.
export const sitemapRoutes = routes.filter(
  (pathname) => pathname !== "/lab" || labWorks.length > 0,
);
export const siteUrl = absoluteUrl;

export function render(pathname, year) {
  return {
    html: renderToString(
      <StaticRouter location={pathname}>
        <App year={year} />
      </StaticRouter>,
    ),
    ...routeMetadata(pathname),
  };
}
