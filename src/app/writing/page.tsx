import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
};

const typeLabel: Record<string, string> = {
  essay: "Essay",
  poem: "Poem",
  note: "Note",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-serif text-3xl font-semibold text-foreground">
        Writing
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Essays and poems, published outside of any deadline.
      </p>

      <div className="mt-12 divide-y divide-border">
        {posts.length === 0 && (
          <p className="py-8 text-muted">
            No posts yet — add .mdx files to content/writing/.
          </p>
        )}
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            className="group block py-7"
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-muted">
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
            <h2 className="mt-2 font-serif text-xl font-semibold text-foreground group-hover:text-accent">
              {post.title}
            </h2>
            {post.excerpt && (
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {post.excerpt}
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
