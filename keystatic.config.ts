import { config, fields, collection, singleton } from "@keystatic/core";

const list = (label: string) =>
  fields.array(fields.text({ label }), { label, itemLabel: (p) => p.value });

export default config({
  storage: { kind: "local" },
  singletons: {
    hero: singleton({
      label: "Hero",
      path: "content/hero",
      schema: {
        statusText: fields.text({
          label: "Availability badge text",
          defaultValue: "Open to internships",
        }),
        showStatusDot: fields.checkbox({
          label: "Show pulsing green dot",
          defaultValue: true,
        }),
        bio: fields.text({
          label: "Short intro line",
          multiline: true,
          defaultValue:
            "Full-stack developer building practical web applications with React, Next.js and Node.js.",
        }),
        collageCaption: fields.text({
          label: "Collage caption",
          defaultValue: "Selected Work · 2025—26",
        }),
        collageImages: fields.array(
          fields.image({
            label: "Card image",
            directory: "public/hero",
            publicPath: "/hero/",
          }),
          {
            label: "Hero collage images (4 recommended)",
            validation: { length: { max: 4 } },
          }
        ),
      },
    }),

    about: singleton({
      label: "About",
      path: "content/about",
      schema: {
        image: fields.image({
          label: "Portrait image",
          directory: "public/about",
          publicPath: "/about/",
        }),
        paragraphs: fields.array(
          fields.text({ label: "Paragraph", multiline: true }),
          { label: "Bio paragraphs" }
        ),
        highlights: fields.array(
          fields.object({
            label: fields.text({ label: "Label" }),
            value: fields.text({ label: "Value" }),
          }),
          {
            label: "Quick facts",
            itemLabel: (p) => p.fields.label.value,
          }
        ),
      },
    }),

    resume: singleton({
      label: "Resume",
      path: "content/resume",
      schema: {
        file: fields.file({
          label: "Resume PDF",
          directory: "public/resume",
          publicPath: "/resume/",
        }),
        lastUpdated: fields.text({
          label: "Last updated text",
          defaultValue: "Updated Dec 2026",
        }),
        description: fields.text({
          label: "Short description",
          multiline: true,
          defaultValue: "My education, projects and skills on one page.",
        }),
        highlights: fields.array(
          fields.object({
            label: fields.text({ label: "Label" }),
            value: fields.text({ label: "Value" }),
          }),
          {
            label: "Mini preview highlights",
            itemLabel: (p) => p.fields.label.value,
          }
        ),
      },
    }),
  },

  collections: {
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*",
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        featured: fields.checkbox({
          label: "Featured project",
          defaultValue: false,
        }),
        description: fields.text({ label: "Description", multiline: true }),
        tags: list("Tags"),
        image: fields.image({
          label: "Cover image",
          directory: "public/projects",
          publicPath: "/projects/",
        }),
        screenshots: fields.array(
          fields.image({
            label: "Screenshot",
            directory: "public/projects",
            publicPath: "/projects/",
          }),
          { label: "Screenshots" }
        ),
        githubUrl: fields.url({ label: "GitHub link" }),
        liveUrl: fields.url({ label: "Live link" }),
        tagline: fields.text({ label: "Tagline" }),
        role: fields.text({ label: "Your role" }),
        duration: fields.text({ label: "Duration" }),
        problem: fields.text({ label: "The problem", multiline: true }),
        solution: list("My approach"),
        stack: fields.array(
          fields.object({
            tech: fields.text({ label: "Technology" }),
            use: fields.text({ label: "Used for" }),
          }),
          { label: "Tech stack", itemLabel: (p) => p.fields.tech.value }
        ),
        features: fields.array(
          fields.object({
            name: fields.text({ label: "Feature" }),
            benefit: fields.text({ label: "What users can do with it" }),
          }),
          { label: "Key features", itemLabel: (p) => p.fields.name.value }
        ),
        architecture: list("How I built it"),
        challenges: fields.array(
          fields.object({
            challenge: fields.text({ label: "Challenge" }),
            cause: fields.text({ label: "Why it happened" }),
            solution: fields.text({ label: "Solution" }),
            learning: fields.text({ label: "What I learned" }),
          }),
          { label: "Challenges", itemLabel: (p) => p.fields.challenge.value }
        ),
        future: list("What's next"),
      },
    }),
  },
});