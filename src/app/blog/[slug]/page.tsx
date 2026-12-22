import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Article } from "@/components/layout/article";
import { posts } from "@/features/portfolio/data/posts";
import { formatDate } from "@/features/portfolio/lib/dates";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) notFound();

  return { title: post.title, description: post.description, alternates: { canonical: `/blog/${slug}` } };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) notFound();

  const { default: Content } = await post.content();

  return (
    <Article title={post.title} meta={formatDate(post.date)} back={{ href: "/blog", label: "Blog" }}>
      <div className="article-prose"><Content /></div>
    </Article>
  );
}
