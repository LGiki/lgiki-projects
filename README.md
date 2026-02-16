# LGiki Projects

A minimal, fast static site built with [Astro](https://astro.build) to showcase my personal projects.

![Astro](https://img.shields.io/badge/Astro-5.x-FF5D01?logo=astro)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-06B6D4?logo=tailwindcss)

## Tech Stack

- **[Astro](https://astro.build/)** - Static site generator with Islands architecture
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Lucide Icons](https://lucide.dev/)** - Beautiful icons
- **[Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)** - Variable font

## Screenshot

![](https://github.com/user-attachments/assets/0eecffaa-6e4e-4dc3-a3da-19ebc10fcaab)

## Development

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/) 10.x

### Getting Started

```bash
# Clone the repository
git clone https://github.com/LGiki/lgiki-projects.git
cd lgiki-projects

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

The development server will start at `http://localhost:4321`.

### Project Structure

```
.
├── public/              # Static assets
│   └── icons/           # Project icons
├── src/
│   ├── components/      # Astro components
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   └── ProjectCard.astro
│   ├── data/            # Data layer
│   │   └── projects.ts  # Project definitions
│   ├── layouts/         # Page layouts
│   ├── pages/           # Route pages
│   │   └── index.astro  # Home page
│   └── styles/          # Global styles
├── astro.config.mjs     # Astro configuration
├── tailwind.config.mjs  # Tailwind CSS configuration
└── tsconfig.json        # TypeScript configuration
```

### Adding New Projects

Projects are defined in `src/data/projects.ts`. Each project follows this structure:

```typescript
{
  name: "Project Name",
  description: "Brief description of the project",
  tags: ["Tag1", "Tag2"],
  liveUrl: "https://example.com",      // Optional
  githubUrl: "https://github.com/...", // Optional
  icon: "/icons/project-icon.svg",     // Optional
  color: "#6366f1",                    // Accent color
}
```

Projects are grouped into categories, each with its own Lucide icon:

```typescript
CategoryName: {
  icon: "IconName",  // Lucide icon component name
  projects: [...]
}
```

## License

MIT License.
