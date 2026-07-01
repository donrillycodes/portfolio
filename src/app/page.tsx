import Link from "next/link";
import { profile, projects } from "@/lib/data";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div className="flex flex-col-reverse items-start gap-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
              {profile.title} · {profile.location}
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              {profile.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                View Projects
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Headshot slot */}
          <div className="h-36 w-36 shrink-0 overflow-hidden rounded-full border border-border bg-accent-soft sm:h-44 sm:w-44">
            {/*
              Add your headshot at: public/images/headshot.jpg
              Then replace this div's contents with:
              <Image src="/images/headshot.jpg" alt={profile.name} width={176} height={176} className="h-full w-full object-cover" />
            */}
            <div className="flex h-full w-full items-center justify-center text-center text-xs text-muted">
              Add headshot
              <br />
              public/images/headshot.jpg
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-4xl px-6 py-14">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            About
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/90">
            {profile.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <h3 className="mt-10 font-serif text-lg font-semibold text-foreground">
            Skills & Tools
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-accent-soft px-3 py-1 text-sm text-foreground/80"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured projects preview */}
      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            Selected Work
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-accent hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href="/projects"
              className="group block rounded-lg border border-border bg-surface p-6 transition-shadow hover:shadow-md"
            >
              <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-accent">
                {project.name}
              </h3>
              <p className="mt-2 text-sm text-muted">{project.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs text-foreground/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
