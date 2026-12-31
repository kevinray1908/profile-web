
const projects = [
  {
    title: "PCB Solder Defect Detection",
    tech: "YOLOv8, OpenCV",
    video: "/projects/pcb-preview.mp4",
    poster: "/projects/pcb-poster.jpg",
    desc:
      "Real-time solder defect detection on PCB boards, reaching ~0.90 mAP@0.5. Built as a final project.",
  },
  {
    title: "Vehicle & Visitor Detection",
    tech: "OpenCV, YOLOv8",
    video: "/projects/vehicle-preview.mp4",
    poster: "/projects/vehicle-poster.jpg",
    desc:
      "Vehicle and visitor detection system built during my internship at PT PLN (Persero).",
  },
];

export default function ProjectsPage() {
  return (
    <main className="page-enter flex-1 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-20">
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tighter text-foreground mb-4">
            selected work
          </h2>
          <p className="text-muted">
            Computer vision projects I&apos;ve built and shipped.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="relative overflow-hidden rounded-[2rem] border border-border bg-white shadow-lg group"
            >
              <div className="h-64 overflow-hidden">
                <video
                  src={p.video}
                  poster={p.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent mb-2">
                  project {i + 1}
                </p>
                <h3 className="font-display font-bold text-xl text-foreground mb-2">
                  {p.title}
                </h3>
                <p className="font-mono text-xs text-accent mb-4">{p.tech}</p>
                <p className="text-sm text-muted leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
