import type { Metadata } from "next";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-serif text-3xl font-semibold text-foreground">
        Get in Touch
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
        Whether it&apos;s a role, a project, or just a technical conversation
        — my inbox is open.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-lg border border-border bg-surface p-6 transition-shadow hover:shadow-md"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            Email
          </p>
          <p className="mt-2 font-serif text-lg text-foreground">
            {profile.email}
          </p>
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-border bg-surface p-6 transition-shadow hover:shadow-md"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            GitHub
          </p>
          <p className="mt-2 font-serif text-lg text-foreground">
            @donrillycodes
          </p>
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-border bg-surface p-6 transition-shadow hover:shadow-md"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            LinkedIn
          </p>
          <p className="mt-2 font-serif text-lg text-foreground">
            Emmanuel Oyenuga
          </p>
        </a>
      </div>
    </div>
  );
}
