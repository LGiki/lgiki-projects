/**
 * Category-first project data for the showcase page.
 * Each category owns an icon and a list of projects.
 */

export interface Project {
  /** Display name */
  name: string;
  /** Short description of the project */
  description: string;
  /** Technology tags */
  tags: string[];
  /** URL to the live deployment */
  liveUrl?: string;
  /** URL to the GitHub repository */
  githubUrl?: string;
  /** Icon key — maps to an inline SVG in the card component */
  icon?: string;
  /** Accent color for this card — matches a CSS custom property name */
  color: string;
}


export interface ProjectCategory {
  /** Lucide icon component export name from @lucide/astro */
  icon: string;
  projects: Project[];
}

export const projects: Record<string, ProjectCategory> = {
  Frontend: {
    icon: "SquareMousePointer",
    projects: [
      {
        name: "Markdown Cleaner",
        description:
          "A PWA that strips Markdown formatting from text.",
        tags: ["React", "TypeScript", "PWA"],
        liveUrl: "https://markdown-cleaner.lgiki.net",
        githubUrl: "https://github.com/LGiki/markdown-cleaner",
        icon: "/icons/markdown-cleaner.svg",
        color: "#6366f1",
      },
      {
        name: "Insta Icon",
        description:
          "A simple text icon generator.",
        tags: ["React", "TypeScript", "PWA"],
        liveUrl: "https://insta-icon.lgiki.net",
        githubUrl: "https://github.com/LGiki/insta-icon",
        icon: "/icons/insta-icon.svg",
        color: "#f43f5e",
      },
      {
        name: "Text Scroller",
        description:
          "A web-based tool built with React that brings vibrant, customizable scrolling text effects.",
        tags: ["React", "TypeScript", "PWA"],
        liveUrl: "https://text-scroller.lgiki.net",
        githubUrl: "https://github.com/LGiki/text-scroller",
        icon: "/icons/text-scroller.svg",
        color: "#f78eb2",
      },
    ],
  },
  Anpu: {
    icon: "Heart",
    projects: [
      {
        name: "Anpu Wrapped 2025",
        description:
          "焦安溥2025年度报告",
        tags: ["焦安溥", "年度报告"],
        liveUrl: "https://2025.anpu.me",
        icon: "/icons/anpu-wrapped-2025.svg",
        color: "#ff918a",
      },
      {
        name: "Anpu Wrapped 2024",
        description:
          "焦安溥2024年度报告",
        tags: ["焦安溥", "年度报告"],
        liveUrl: "https://2024.anpu.me",
        icon: "/icons/anpu-wrapped-2024.svg",
        color: "#53c2fc",
      },
    ],
  },
  'Browser Extension': {
    icon: "Globe",
    projects: [
      {
        name: "Cosmos Enhanced",
        description:
          "一个增强小宇宙播客网页端使用体验的浏览器插件，可以方便地下载小宇宙节目音频、下载小宇宙单集封面高清大图等",
        tags: ["JavaScript", "Brwoser", "Extension"],
        githubUrl: "https://github.com/LGiki/cosmos-enhanced",
        icon: "/icons/cosmos-enhanced.png",
        color: "#ff9838",
      },
    ],
  },
};
