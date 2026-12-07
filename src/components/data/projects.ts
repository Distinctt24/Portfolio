export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "kanto-larong-kalye",
    title: "Kanto: Larong Kalye",
    description:
      "A Roblox game celebrating classic Filipino street games, bringing nostalgic neighborhood gameplay and Filipino culture into an interactive multiplayer experience.",
    image: "/images/Kanto-larong-kalye.png",
    techStack: ["Roblox Studio", "Luau", "Game Design", "3D Modeling"],
    liveUrl:
      "https://www.roblox.com/share?code=638eb9a91340e044bcaec00dd7a9cd4c&type=ExperienceDetails&stamp=1796657709587",
    liveLabel: "Play on Roblox",
    featured: true,
  },
  {
    id: "yskip",
    title: "YSkip",
    description:
      "A sleek, fast web application focused on streamlined user workflows, clean UI architecture, and responsive performance across devices.",
    image: "/images/yskip.png",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://yskip-dev.vercel.app/",
    liveLabel: "Live Demo",
    githubUrl: "https://github.com/yourusername/yskip",
    featured: true,
  },
];