
const tools = [
  { name: "OpenCV", level: 90 },
  { name: "YOLOv8", level: 85 },
  { name: "PyTorch", level: 80 },
  { name: "CustomTkinter", level: 75 },
  { name: "Git", level: 85 },
  { name: "Docker", level: 70 },
  { name: "Linux", level: 80 },
  { name: "MySQL", level: 75 },
];

const devTools = [
  { name: "Python", level: 90 },
  { name: "C++", level: 85 },
  { name: "PHP", level: 75 },
  { name: "HTML/CSS", level: 90 },
  { name: "JavaScript", level: 85 },
];

const experience = [
  {
    role: "Software Engineer Intern",
    company: "PT PLN (Persero)",
    period: "Jan 2025 – Jun 2025",
    desc:
      "Developed vehicle & human detection application using computer vision (OpenCV, YOLOv8).",
  },
  {
    role: "Bachelor of Applied Computer Engineering",
    company: "Politeknik Elektronika Negeri Surabaya (PENS)",
    period: "Aug 2022 – Jul 2026",
    desc: "IPK 3.65/4.00 · Focus on Software Engineering, AI, and Computer Vision.",
  },
  {
    role: "Senior High School",
    company: "SMA Negeri 2 Surabaya",
    period: "Jul 2019 – May 2022",
    desc: "Natural Science Program.",
  },
];

export default function WorkPage() {
  return (
    <main className="page-enter flex-1 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-20">
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tighter text-foreground mb-4">
            work &amp; skills
          </h2>
          <p className="text-muted">
            Tools I use daily and the path that brought me here.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          <div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground mb-8 tracking-tight">
              tools
            </h3>
            <div className="space-y-6">
              {tools.map((t) => (
                <div key={t.name} className="group">
                  <div className="flex justify-between mb-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted group-hover:text-accent transition-colors">
                      {t.name}
                    </span>
                    <span className="font-mono text-xs font-bold text-accent">
                      {t.level}%
                    </span>
                  </div>
                  <div className="h-1 w-full bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full transition-all duration-700"
                      style={{ width: `${t.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground mb-8 tracking-tight">
              development
            </h3>
            <div className="space-y-6">
              {devTools.map((t) => (
                <div key={t.name} className="group">
                  <div className="flex justify-between mb-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted group-hover:text-accent transition-colors">
                      {t.name}
                    </span>
                    <span className="font-mono text-xs font-bold text-accent">
                      {t.level}%
                    </span>
                  </div>
                  <div className="h-1 w-full bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full transition-all duration-700"
                      style={{ width: `${t.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
          {experience.map((item, i) => (
            <div key={i} className="relative pl-10 mb-16">
              <div className="absolute left-0 top-0 w-2 h-2 rounded-full bg-accent border-2 border-background" />
              <div className="flex justify-between items-end mb-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
                  {item.period}
                </span>
                <span className="font-mono text-sm font-bold text-accent">
                  {item.role}
                </span>
              </div>
              <p className="font-mono text-sm font-bold text-foreground">
                {item.company}
              </p>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
