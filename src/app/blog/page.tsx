import type { Metadata } from "next";
import Link from "next/link";

import { posts } from "@/features/portfolio/data/posts";
import { formatDate } from "@/features/portfolio/lib/dates";

export const metadata: Metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  robots: posts.length ? undefined : { index: false, follow: true },
};

export default function Blog() {
  const orderedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="section-rule" aria-labelledby="blog-heading">
      <h1 id="blog-heading" className="panel-padding border-b border-border py-5 text-3xl font-semibold tracking-tight">Blog</h1>
      {orderedPosts.length ? (
        <ul className="divide-y divide-border">
          {orderedPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="panel-padding block py-4 hover:bg-muted focus-visible:-outline-offset-2">
                <h2 className="text-lg font-semibold leading-tight">{post.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{post.description}</p>
                <time dateTime={post.date} className="mt-2 block font-mono text-xs text-muted-foreground">{formatDate(post.date)}</time>
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className="panel-padding py-5 text-sm text-muted-foreground">No posts yet.</p>}
    </section>
  );
}
