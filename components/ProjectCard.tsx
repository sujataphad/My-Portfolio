import type { Project } from "@/data/projects";
import Slideshow from "./Slideshow";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, image, githubUrl, liveUrl, featured } =
    project;

  return (
    <article
      className={`group relative flex flex-col rounded-[24px] border border-white/60 bg-white/45 p-2 shadow-[0_14px_35px_-18px_rgba(92,70,58,0.16)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-mauve/35 hover:bg-white/60 hover:shadow-[0_24px_48px_-16px_rgba(92,70,58,0.24)] ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      {/* Framed screenshot area */}
      <div
        className={`relative overflow-hidden rounded-[18px] bg-champagne ${
          featured ? "aspect-21/9" : "aspect-video"
        }`}
      >
        <div className="size-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <Slideshow images={project.screenshots ?? [image]} alt={title} />
        </div>

        {/* Soft featured badge */}
        {featured && (
          <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-cream/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-deep-mauve backdrop-blur-sm">
            <span className="text-mauve" aria-hidden>
              ✦
            </span>
            <span>Featured</span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5 pt-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-deep-mauve transition-colors duration-300 group-hover:text-deep-mauve/90">
            {title}
          </h3>
          <span
            aria-hidden
            className="mt-1 shrink-0 text-xs text-mauve/50 transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:text-mauve"
          >
            ♡
          </span>
        </div>

        <p className="mb-5 text-sm font-light leading-relaxed text-text-mid/90">
          {description}
        </p>

        {/* Soft sage tag pills */}
        <ul className="mb-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-sage-dark/15 bg-sage-dark/10 px-3 py-1 text-[11px] font-medium tracking-wide text-sage-dark"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Tactile action buttons pinned cleanly to the bottom */}
        <div className="mt-auto flex flex-wrap items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.16em]">
          <Link
            href={`/projects/${project.slug}`}
            className="rounded-full border border-mauve/25 bg-cream/70 px-4 py-2 text-deep-mauve transition-all duration-300 after:absolute after:inset-0 hover:border-deep-mauve/40 hover:bg-cream"
          >
            Case Study
          </Link>

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-deep-mauve px-4 py-2 text-cream shadow-[0_8px_20px_-8px_rgba(92,70,58,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-mauve/90"
            >
              <span>Live Demo</span>
              <span aria-hidden className="text-[10px]">
                ↗
              </span>
            </a>
          )}

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 rounded-full border border-mauve/25 bg-cream/40 px-4 py-2 text-text-mid transition-all duration-300 hover:-translate-y-0.5 hover:border-mauve/50 hover:bg-cream/80 hover:text-deep-mauve"
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}