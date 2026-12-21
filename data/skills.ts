export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  { title: "Frontend Development", skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"] },
  { title: "Backend Development", skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"] },
  { title: "Database", skills: ["MongoDB", "Mongoose", "SQL"] },
  { title: "Tools & Platforms", skills: ["Git", "GitHub", "VS Code", "Postman", "Docker", "Vercel", "Render"] },
  { title: "Core Concepts", skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "Problem Solving"] },
];