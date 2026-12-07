export interface SkillCategory {
  title: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    description: "Building responsive, accessible, and interactive user interfaces.",
    items: [
      "ReactJS",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Vite",
    ],
  },
  {
    title: "Backend & Databases",
    description: "Handling data persistence and server-side application logic.",
    items: ["Node.js", "MySQL", "Supabase"],
  },
  {
    title: "Tools & Workflow",
    description: "Version control, UI prototyping, and modern deployment pipelines.",
    items: ["Git", "GitHub", "VS Code", "Figma", "Vercel"],
  },
];