import type { Metadata } from "next";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-serif text-3xl font-semibold text-foreground">
        Projects
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        A selection of things I&apos;ve built and shipped — full-stack
        platforms and mobile apps.
      </p>

      <div className="mt-12 space-y-16">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="border-t border-border pt-10 first:border-t-0 first:pt-0"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                {project.name}
              </h2>
              <div className="flex gap-4 text-sm font-medium">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:underline"
                  >
                    Live site →
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent hover:underline"
                >
                  GitHub →
                </a>
              </div>
            </div>

            <p className="mt-1 text-sm font-medium uppercase tracking-wide text-muted">
              {project.tagline}
            </p>

            {/* Screenshot slot */}
            <div className="mt-6 flex h-56 items-center justify-center rounded-lg border border-dashed border-border bg-accent-soft text-center text-sm text-muted sm:h-72">
              Add screenshot(s) at
              <br />
              {`public/images/${project.imageSlot}`}
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/90">
              {project.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {project.stats && (
              <div className="mt-6 grid grid-cols-3 gap-4 rounded-lg border border-border bg-surface p-4">
                {project.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-serif text-xl font-semibold text-accent">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-accent-soft px-3 py-1 text-xs text-foreground/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
