import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "@/keystatic.config";
import type { Project } from "@/data/projects";

const reader = createReader(process.cwd(), keystaticConfig);

export async function getProjects(): Promise<Project[]> {
  "use cache";
  const all = await reader.collections.projects.all();

  return all.map(({ slug, entry: e }) => {
    const shots = e.screenshots.filter((s): s is string => Boolean(s));
    return {
      slug,
      title: e.title,
      featured: e.featured,
      description: e.description,
      tags: [...e.tags],
      image: e.image ?? shots[0] ?? "",
      screenshots: shots.length ? shots : undefined,
      githubUrl: e.githubUrl ?? "",
      liveUrl: e.liveUrl ?? undefined,
      caseStudy: e.problem
        ? {
            tagline: e.tagline,
            role: e.role,
            duration: e.duration,
            problem: e.problem,
            solution: [...e.solution],
            stack: [...e.stack],
            features: [...e.features],
            architecture: [...e.architecture],
            challenges: [...e.challenges],
            future: [...e.future],
          }
        : undefined,
    };
  });
}

export async function getHero() {
  "use cache";
  return reader.singletons.hero.read();
}

export async function getAbout() {
  "use cache";
  return reader.singletons.about.read();
}

export async function getResume() {
  "use cache";
  return reader.singletons.resume.read();
}