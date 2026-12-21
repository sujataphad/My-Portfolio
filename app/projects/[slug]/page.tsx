import Link from "next/link";
import { notFound } from "next/navigation";
import Slideshow from "@/components/Slideshow";
import { getProjects } from "@/components/lib/projects";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = (await getProjects()).find((p) => p.slug === slug);
  if (!project) notFound();
  const study = project.caseStudy;

  return (
    <main className="min-h-screen bg-cream px-6 pb-28 pt-28 md:px-16">
      <div className="mx-auto w-full max-w-6xl">
        {/* Back link */}
        <Link
          href="/#projects"
          className="group mb-8 inline-flex items-center gap-2 rounded-full border border-mauve/25 bg-cream/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-text-mid transition-all duration-300 hover:border-deep-mauve/40 hover:text-deep-mauve"
        >
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          >
            ←
          </span>
          <span>All Projects</span>
        </Link>

        {/* Split Layout: Left sticky slideshow + header, Right scrollable info */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {/* Left Column (Sticky on desktop) */}
          <div className="space-y-6 lg:sticky lg:top-28">
            <header>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-mauve/40" aria-hidden />
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
                  Case Study
                </p>
              </div>

              <h1 className="font-serif text-4xl font-light tracking-tight text-deep-mauve md:text-5xl">
                {project.title}
              </h1>

              <p className="mt-3 text-sm font-light leading-relaxed text-text-mid/90 md:text-base">
                {study?.tagline ?? project.description}
              </p>

              {study && (
                <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-mauve">
                  <span>{study.role}</span>
                  <span aria-hidden className="text-mauve/40">
                    ✦
                  </span>
                  <span>{study.duration}</span>
                </div>
              )}
            </header>

            {/* Framed Slideshow */}
            <Slideshow
              images={project.screenshots ?? [project.image]}
              alt={project.title}
              framed
            />

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em]">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-deep-mauve px-6 py-2.5 text-cream shadow-[0_8px_20px_-8px_rgba(92,70,58,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-mauve/90"
                >
                  <span>Try It Live</span>
                  <span aria-hidden className="text-[10px]">
                    ↗
                  </span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-mauve/30 bg-cream/60 px-6 py-2.5 text-text-mid transition-all duration-300 hover:-translate-y-0.5 hover:border-deep-mauve/40 hover:bg-cream hover:text-deep-mauve"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Right Column: Project Info & Case Study */}
          <div className="space-y-6">
            {study ? (
              <>
                <Block index="01" title="The problem">
                  <p className="border-l border-mauve/30 pl-4 text-sm font-light leading-relaxed text-text-mid/90">
                    {study.problem}
                  </p>
                </Block>

                <Block index="02" title="My approach">
                  <List items={study.solution} />
                </Block>

                <Block index="03" title="Tech stack">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {study.stack.map((s) => (
                      <div
                        key={s.tech}
                        className="rounded-2xl border border-mauve/20 bg-white/45 p-3.5 backdrop-blur-sm"
                      >
                        <p className="font-serif text-base text-deep-mauve">
                          {s.tech}
                        </p>
                        <p className="mt-0.5 text-xs font-light text-text-mid">
                          {s.use}
                        </p>
                      </div>
                    ))}
                  </div>
                </Block>

                <Block index="04" title="Key features">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {study.features.map((f) => (
                      <div
                        key={f.name}
                        className="rounded-2xl border border-sage-dark/15 bg-sage-dark/5 p-3.5"
                      >
                        <p className="font-serif text-base text-sage-dark">
                          {f.name}
                        </p>
                        <p className="mt-0.5 text-xs font-light text-text-mid">
                          {f.benefit}
                        </p>
                      </div>
                    ))}
                  </div>
                </Block>

                <Block index="05" title="How I built it">
                  <List items={study.architecture} />
                </Block>

                <Block index="06" title="Challenges">
                  <div className="space-y-4">
                    {study.challenges.map((c) => (
                      <div
                        key={c.challenge}
                        className="rounded-2xl border border-mauve/25 bg-mauve/10 p-5 backdrop-blur-sm"
                      >
                        <p className="mb-2.5 font-serif text-lg text-deep-mauve">
                          {c.challenge}
                        </p>
                        <dl className="space-y-1.5 text-xs font-light leading-relaxed text-text-mid">
                          <div>
                            <dt className="inline font-medium text-deep-mauve">
                              Cause:{" "}
                            </dt>
                            <dd className="inline">{c.cause}</dd>
                          </div>
                          <div>
                            <dt className="inline font-medium text-deep-mauve">
                              Solution:{" "}
                            </dt>
                            <dd className="inline">{c.solution}</dd>
                          </div>
                          <div>
                            <dt className="inline font-medium text-sage-dark">
                              Learned:{" "}
                            </dt>
                            <dd className="inline">{c.learning}</dd>
                          </div>
                        </dl>
                      </div>
                    ))}
                  </div>
                </Block>

                <Block index="07" title="What’s next">
                  <List items={study.future} />
                </Block>
              </>
            ) : (
              /* Fallback if a project doesn't have caseStudy data yet */
              <Block index="01" title="Overview">
                <p className="mb-4 text-sm font-light leading-relaxed text-text-mid/90">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-sage-dark/15 bg-sage-dark/10 px-3 py-1 text-[11px] font-medium text-sage-dark"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </Block>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function Block({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[24px] border border-white/60 bg-white/35 p-6 shadow-[0_14px_35px_-18px_rgba(92,70,58,0.1)] backdrop-blur-sm">
      <div className="mb-4 flex items-baseline gap-3 border-b border-mauve/20 pb-2.5">
        <span className="font-serif text-sm text-mauve/70">{index}</span>
        <h2 className="font-serif text-xl font-normal text-deep-mauve md:text-2xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm font-light text-text-mid/90">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span aria-hidden className="mt-1.5 text-[10px] text-mauve/70">
            ✦
          </span>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}