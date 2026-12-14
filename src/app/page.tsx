import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Minimal Header */}
      <header className="border-b border-border/70 bg-bg/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[760px] items-center justify-between px-5 sm:px-8">
          <span className="font-serif text-xl font-medium tracking-tight text-navy">
            {profile.name}
          </span>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-[760px] flex-1 px-5 py-12 sm:px-8 sm:py-16">
        {/* Basic Info / Intro */}
        <section className="border-b border-border pb-12">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-lavender/35 bg-lavender-soft px-3 py-1 font-medium text-navy">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
              {profile.rightToWork}
            </span>
            <span className="text-ink-muted">{profile.location}</span>
          </div>

          <h1 className="font-serif text-3xl leading-[1.16] font-normal tracking-tight text-ink sm:text-4xl">
            {profile.name}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {profile.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:text-bg"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-lavender/50 hover:text-ink"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-lavender/50 hover:text-ink"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
            <CopyEmailButton email={profile.email} />
          </div>
        </section>

        {/* Projects */}
        <section aria-labelledby="projects-heading" className="border-b border-border py-12">
          <div className="mb-8">
            <span className="section-index">Projects</span>
            <h2
              id="projects-heading"
              className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl"
            >
              Selected software engineering work
            </h2>
          </div>

          <div className="space-y-8">
            {projects.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs text-lavender">
                    {project.context}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {project.period}
                  </span>
                </div>

                <h3 className="mt-1.5 font-serif text-xl font-medium text-ink sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.image && (
                  <div className="mt-5 overflow-hidden rounded-xl border border-border bg-surface-subtle/40">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={1440}
                      height={900}
                      className="aspect-[16/9] w-full object-cover object-top"
                    />
                  </div>
                )}

                {project.gallery && project.gallery.length > 0 && (
                  <ProjectGallery
                    items={project.gallery}
                    projectTitle={project.title}
                  />
                )}

                {(project.liveUrl || project.repoUrl) && (
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:text-bg"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-lavender/50 hover:text-navy"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub repository</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Quiet Background Summary */}
        <section aria-labelledby="background-heading" className="py-12">
          <div className="mb-6">
            <span className="section-index">Background</span>
            <h2
              id="background-heading"
              className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-ink"
            >
              Education, experience &amp; languages
            </h2>
          </div>

          <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
            <div className="p-5">
              <div className="mb-3 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                Education
              </div>
              <div className="space-y-2.5 text-sm">
                {profile.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <span className="font-medium text-ink">
                        {edu.institution}
                      </span>{" "}
                      <span className="text-ink-secondary">&mdash; {edu.detail}</span>
                    </div>
                    <span className="shrink-0 whitespace-nowrap font-mono text-xs text-ink-muted">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5">
              <div className="mb-3 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                Experience
              </div>
              <div className="space-y-3 text-sm">
                {profile.experience.map((exp) => (
                  <div key={exp.company}>
                    <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                      <div>
                        <span className="font-medium text-ink">{exp.company}</span>{" "}
                        <span className="text-ink-secondary">&mdash; {exp.role}</span>
                      </div>
                      <span className="shrink-0 whitespace-nowrap font-mono text-xs text-ink-muted">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {exp.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5">
              <div className="mb-1.5 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                Languages
              </div>
              <p className="text-sm text-ink-secondary">{profile.languages}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-bg">
        <div className="mx-auto flex max-w-[760px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-ink-muted sm:px-8">
          <span>
            {profile.name} &middot; {profile.role}
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-ink"
          >
            {profile.email}
          </a>
        </div>
      </footer>
    </div>
  );
}
