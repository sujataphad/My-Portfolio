export type CaseStudyData = {
  tagline: string;
  role: string;
  duration: string;
  problem: string;
  solution: string[];
  stack: { tech: string; use: string }[];
  features: { name: string; benefit: string }[];
  architecture: string[];
  diagram?: string;
  challenges: { challenge: string; cause: string; solution: string; learning: string }[];
  future: string[];
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  screenshots?: string[];
  featured?: boolean;
  caseStudy?: CaseStudyData;
  slug : string;
};

export const projects: Project[] = [
  {
    title: "ApplyNest",
    description:
      "A job application tracker built with the MERN stack to keep applications organised in one place.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    image: "/projects/applynest.png",
    githubUrl: "https://github.com/your-username/applynest",
    // featured: true,
        liveUrl: "[your Netlify link]",
    screenshots: ["/projects/applynest/1.png", "/projects/applynest/2.png", "/projects/applynest/3.png"],
    caseStudy: {
      tagline: "Every application in one place",
      role: "[Your role]",
      duration: "[Duration]",
      problem: "Managing job and internship applications across different platforms gets overwhelming. I wanted one place to track them and monitor progress.",
      solution: ["Centralized application tracking", "Kanban board for application status", "Analytics dashboard for progress"],
      stack: [
        { tech: "React", use: "User interface" },
        { tech: "Node.js + Express", use: "REST APIs" },
        { tech: "MongoDB", use: "Data storage" },
        { tech: "JWT", use: "Authentication" },
        { tech: "Python + Flask", use: "Analytics microservice" },
      ],
      features: [
        { name: "Kanban board", benefit: "See the stage of every application at a glance" },
        { name: "Analytics dashboard", benefit: "[What can a user learn from it?]" },
      ],
      architecture: ["Frontend on Netlify", "Backend on Render", "[How a request flows, including auth and Flask]"],
      challenges: [{ challenge: "[What went wrong?]", cause: "[Why?]", solution: "[Your fix]", learning: "[Takeaway]" }],
      future: ["[Improvement 1]", "[Improvement 2]"],
    },
    slug: "applynest",
  },
  {
    title: "Velora",
    description: "A MERN e-commerce platform with an admin panel.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    image: "/projects/velora.png",
    githubUrl: "https://github.com/your-username/velora",
        liveUrl: "[your Netlify link]",
    screenshots: ["/projects/applynest/1.png", "/projects/applynest/2.png", "/projects/applynest/3.png"],
    caseStudy: {
      tagline: "Every application in one place",
      role: "[Your role]",
      duration: "[Duration]",
      problem: "Managing job and internship applications across different platforms gets overwhelming. I wanted one place to track them and monitor progress.",
      solution: ["Centralized application tracking", "Kanban board for application status", "Analytics dashboard for progress"],
      stack: [
        { tech: "React", use: "User interface" },
        { tech: "Node.js + Express", use: "REST APIs" },
        { tech: "MongoDB", use: "Data storage" },
        { tech: "JWT", use: "Authentication" },
        { tech: "Python + Flask", use: "Analytics microservice" },
      ],
      features: [
        { name: "Kanban board", benefit: "See the stage of every application at a glance" },
        { name: "Analytics dashboard", benefit: "[What can a user learn from it?]" },
      ],
      architecture: ["Frontend on Netlify", "Backend on Render", "[How a request flows, including auth and Flask]"],
      challenges: [{ challenge: "[What went wrong?]", cause: "[Why?]", solution: "[Your fix]", learning: "[Takeaway]" }],
      future: ["[Improvement 1]", "[Improvement 2]"],
    },
    slug: "velora",
  },
];