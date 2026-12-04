import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";

import "../fonts/satoshi.css";
import iconURl from "./icon.svg";
import { Providers } from "@/components/providers";

import "./global.css";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "foldo" },
      {
        name: "description",
        content: "A privacy-first document productivity platform",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "icon", href: iconURl, type: "image/svg+xml" }],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          <Outlet />
          <Scripts />
        </Providers>
      </body>
    </html>
  );
}
