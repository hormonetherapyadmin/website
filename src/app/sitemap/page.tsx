import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { isIndexingAllowed } from "@/lib/env";
import { introCopy, loadQuizWording } from "@/lib/quiz-copy";
import { loadSitemapLinks, organizeSitemap, SITEMAP_PATH } from "@/lib/sitemap";
import { QUIZ_PATH } from "@/lib/site";
import styles from "./sitemap.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const index = isIndexingAllowed();
  return {
    title: "Sitemap",
    description: "Pages and blog posts on Hormone Therapy Hub.",
    alternates: { canonical: SITEMAP_PATH },
    robots: { index, follow: index },
  };
}

export default async function SitemapPage() {
  const [links, wording] = await Promise.all([
    loadSitemapLinks(),
    loadQuizWording(),
  ]);
  const { pages, posts } = organizeSitemap(links);
  const home = pages.find((page) => page.path === "/");
  const pageLinks = [
    { title: home?.title ?? "Home", path: "/" },
    ...[
      ...pages.filter((page) => page.path !== "/"),
      { title: introCopy(wording).heading, path: QUIZ_PATH },
    ].sort((a, b) =>
      a.title.localeCompare(b.title, "en", { sensitivity: "base" }),
    ),
    { title: "Sitemap", path: SITEMAP_PATH, current: true },
  ];

  return (
    <SiteShell>
      <div className={styles.wrap}>
        <h1 className={styles.heading}>Sitemap</h1>
        <p className={styles.lede}>
          {countLabel(pageLinks.length, "page", "pages")} and{" "}
          {countLabel(posts.length, "blog post", "blog posts")}.
        </p>
        <div className={styles.groups}>
          <section aria-labelledby="sitemap-pages">
            <h2 id="sitemap-pages" className={styles.groupTitle}>
              Pages
            </h2>
            <ul className={styles.list}>
              {pageLinks.map((link) => (
                <li key={link.path} className={styles.item}>
                  <a
                    href={link.path}
                    className={styles.link}
                    aria-current={
                      "current" in link && link.current ? "page" : undefined
                    }
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="sitemap-posts">
            <h2 id="sitemap-posts" className={styles.groupTitle}>
              Blog
            </h2>
            {posts.length === 0 ? (
              <p className={styles.empty}>
                Published posts will be listed here.
              </p>
            ) : (
              <ul className={styles.list}>
                {posts.map((post) => (
                  <li key={post.path} className={styles.item}>
                    <a href={post.path} className={styles.link}>
                      {post.title}
                    </a>
                    {post.date ? (
                      <time dateTime={post.published}>{post.date}</time>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </SiteShell>
  );
}

function countLabel(count: number, singular: string, plural: string) {
  return `${count} ${count === 1 ? singular : plural}`;
}
