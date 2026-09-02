"use client";

const tools = [
  "OpenCV",
  "Ultralytics YOLOv8",
  "PyTorch",
  "CustomTkinter",
  "Git",
  "Docker",
  "Linux",
  "MySQL",
];

const devTools = ["Python", "C++", "PHP", "HTML/CSS", "JavaScript"];

type Project = {
  title: string;
  tech: string;
  video: string;
  poster: string;
};

const projects: Project[] = [
  {
    title: "PCB Solder Defect Detection",
    tech: "YOLOv8, OpenCV",
    video: "/projects/pcb-preview.mp4",
    poster: "/projects/pcb-poster.jpg",
  },
  {
    title: "Vehicle & Visitor Detection",
    tech: "OpenCV, YOLOv8",
    video: "/projects/vehicle-preview.mp4",
    poster: "/projects/vehicle-poster.jpg",
  },
];

function Chip({ label }: { label: string }) {
  return (
    <span className="rounded-lg border border-chrome/10 bg-white/70 px-3 py-1.5 font-mono text-xs text-chrome shadow-[0_2px_4px_rgba(0,0,0,0.06)]">
      {label}
    </span>
  );
}

export default function WorkContent() {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-lg bg-accent/10 p-4 text-sm text-accent">
        Accepting work offers via my{" "}
        <a
          href="mailto:kevinray1908@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline decoration-2 decoration-accent/50 transition-colors hover:decoration-accent"
        >
          work email
        </a>
        <br />
        I do web/app development, computer vision, deep learning, and machine learning research. :)
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 font-mono text-sm font-semibold uppercase tracking-wide text-accent">
            Tools
          </h3>
          <div className="flex flex-wrap gap-2">
            {tools.map((t) => (
              <Chip key={t} label={t} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-2 font-mono text-sm font-semibold uppercase tracking-wide text-accent">
            Development
          </h3>
          <div className="flex flex-wrap gap-2">
            {devTools.map((t) => (
              <Chip key={t} label={t} />
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-chrome/10" />

      <div>
        <h3 className="mb-3 font-mono text-sm font-semibold uppercase tracking-wide text-accent">
          Projects
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {projects.map((p) => (
            <div
              key={p.title}
              className="overflow-hidden rounded-lg border border-chrome/10 bg-white/70"
            >
              <div className="flex h-40 items-center justify-center overflow-hidden bg-accent/10">
                <video
                  src={p.video}
                  poster={p.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  controls
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-3">
                <p className="font-mono text-sm font-semibold text-chrome">
                  {p.title}
                </p>
                <p className="text-xs text-chrome/60">{p.tech}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
