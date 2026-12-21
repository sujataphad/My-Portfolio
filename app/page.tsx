import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import SectionDivider from "@/components/SectionDivider";
import { getProjects, getHero, getAbout, getResume } from "@/components/lib/projects";

export default async function Home() {
  const [projects, hero, about, resume] = await Promise.all([
  getProjects(),
  getHero(),
  getAbout(),
  getResume(),
]);

  return (
    <main>
      <Hero data={hero}/>
      <SectionDivider bg="bg-gradient-to-b from-cream to-warm-white" />
      <About data={about}/>
      <SectionDivider bg="bg-gradient-to-b from-warm-white to-cream" />
      <Skills />
      <SectionDivider bg="bg-gradient-to-b from-cream to-warm-white" />
      <Education />
      <SectionDivider bg="bg-gradient-to-b from-warm-white to-cream" />

      <section
        id="projects"
        className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-28 md:px-16"
      >
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-mauve/40" aria-hidden />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
                Case Studies &amp; Builds
              </p>
            </div>

            <h2 className="font-serif text-5xl font-light tracking-tight md:text-6xl">
              Selected <em className="text-deep-mauve">Projects</em>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end md:text-right">
            <p className="max-w-xs text-sm font-light leading-relaxed text-text-mid/90">
              A curated mix of full-stack applications and AI/ML projects built
              from idea to deployment.
            </p>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-mauve">
              <span aria-hidden>✦</span>
              <span>{projects.length} Featured Works</span>
            </span>
          </div>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <SectionDivider bg="bg-gradient-to-b from-cream to-warm-white" />
      <Resume data={resume} />
      <SectionDivider bg="bg-gradient-to-b from-warm-white to-cream" />
      <Contact />
    </main>
  );
}