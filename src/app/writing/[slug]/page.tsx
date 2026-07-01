import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

const typeLabel: Record<string, string> = {
  essay: "Essay",
  poem: "Poem",
  note: "Note",
};

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-6 py-16">
      <Link
        href="/writing"
        className="text-sm font-medium text-accent hover:underline"
      >
        ← Back to Writing
      </Link>

      <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-wide text-muted">
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-accent">
          {typeLabel[post.type] ?? post.type}
        </span>
        {post.date && (
          <time>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        )}
        <span>· {post.readingTime}</span>
      </div>

      <h1 className="mt-3 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
        {post.title}
      </h1>

      <div className="prose-writing mt-10">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
