const stackGroups = [
  {
    title: "Application",
    technologies: [
      {
        name: "Next.js",
        version: "16.3.4",
        description: "App Router, route handling, and production builds.",
      },
      {
        name: "React",
        version: "19.2.8",
        description: "Page components and interactive interface behavior.",
      },
      {
        name: "TypeScript",
        version: "5.x",
        description: "Typed application code.",
      },
    ],
  },
  {
    title: "Interface",
    technologies: [
      {
        name: "Tailwind CSS",
        version: "4.x",
        description: "Responsive utility styling.",
      },
      {
        name: "CSS",
        version: "Custom",
        description: "Page transitions, FAQ motion, and reduced-motion support.",
      },
      {
        name: "Font Awesome",
        version: "React 3.5.0 · Icons 7.3.1",
        description: "Brand icons for social profile links.",
      },
    ],
  },
  {
    title: "Images and fonts",
    technologies: [
      {
        name: "next/image",
        version: "Built-in",
        description: "Responsive profile photo loading and image optimization.",
      },
      {
        name: "next/font/google",
        version: "Built-in",
        description: "Merriweather, Roboto Mono, and Zen Kaku Gothic New.",
      },
    ],
  },
];

export default function TechStackPage() {
  return (
    <main className="page-enter flex-1 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tighter text-foreground mb-4">
            tech stack
          </h2>
          <p className="text-muted">
            Technologies used to build this portfolio.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stackGroups.map((group) => (
            <section
              key={group.title}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-accent mb-8">
                {group.title}
              </h3>
              <ul className="space-y-6">
                {group.technologies.map((technology) => (
                  <li
                    key={technology.name}
                    className="border-t border-border pt-5"
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h4 className="font-display font-bold text-lg text-foreground">
                        {technology.name}
                      </h4>
                      <span className="font-mono text-[10px] font-bold text-muted whitespace-nowrap">
                        {technology.version}
                      </span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      {technology.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
