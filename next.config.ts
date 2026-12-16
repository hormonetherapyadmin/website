import { createClient } from "@prismicio/client";
import type { NextConfig } from "next";
import prismicConfig from "./prismic.config.json";
import { isIndexingAllowed } from "./src/lib/env";
import { redirectRules } from "./src/lib/site-redirects";
import { tagRedirectRules } from "./src/lib/tag-redirects";
import { QUIZ_PATH, QUIZ_PREVIOUS_PATH } from "./src/lib/site";

const nextConfig: NextConfig = {
  // Matches the live Wix URLs, which have no trailing slash.
  trailingSlash: false,
  // A second local server can use another folder. Vercel leaves this unset.
  ...(process.env.LOCAL_DIST_DIR
    ? { distDir: process.env.LOCAL_DIST_DIR }
    : {}),

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.prismic.io",
      },
      // SVG files live on the repo CDN. next/image serves them from
      // this site when dangerouslyAllowSVG is on, so the browser does
      // not request cdn.prismic.io (and does not send Prismic cookies).
      {
        protocol: "https",
        hostname: "*.cdn.prismic.io",
      },
      // Prismic image fields can store an Unsplash URL. next/image
      // throws at render time if the host is missing here.
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    // SVG is otherwise left as a direct CDN request. Next still sends
    // its default image policy: script-src 'none'; frame-src 'none'; sandbox.
    dangerouslyAllowSVG: true,
  },

  async redirects() {
    const client = createClient(prismicConfig.repositoryName, {
      routes: prismicConfig.routes,
      ...(process.env.PRISMIC_ACCESS_TOKEN
        ? { accessToken: process.env.PRISMIC_ACCESS_TOKEN }
        : {}),
    });
    const document = await client.getSingle("redirect").catch(() => null);
    const fromCms = document ? redirectRules(document.data.redirects) : [];
    // The quiz moved. This ships with the app, so the old address
    // redirects on the same deploy. A matching CMS row is dropped.
    const quizRedirect = {
      source: QUIZ_PREVIOUS_PATH,
      destination: QUIZ_PATH,
      permanent: true,
    };
    const cmsRules = fromCms.filter(
      (rule) => rule.source !== quizRedirect.source,
    );
    // Wix blog archives and the three old sitemap files. Exact rows
    // come first. A CMS row with the same From path wins.
    const claimed = new Set([
      quizRedirect.source,
      ...cmsRules.map((rule) => rule.source),
    ]);
    return [quizRedirect, ...cmsRules, ...tagRedirectRules(claimed)];
  },

  async headers() {
    if (isIndexingAllowed()) {
      return [];
    }

    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
