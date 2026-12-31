import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="page-enter flex-1 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start lg:items-center">
          <div className="w-full lg:w-1/3 shrink-0">
            <div className="relative">
              <div className="absolute -inset-2 rounded-[2rem] bg-accent/20 blur opacity-60" />
              <Image
                src="/avatar.JPG"
                alt="Kevin Rayhan Suxmono"
                width={4000}
                height={6000}
                sizes="(min-width: 1024px) 33vw, calc(100vw - 32px)"
                className="relative z-10 w-full h-[440px] object-cover rounded-[2rem] border border-border shadow-[0_0_0_1px_rgba(217,119,6,0.15)]"
              />
            </div>
          </div>
          <div className="w-full lg:w-2/3 flex flex-col gap-8">
            <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tighter text-foreground">
              about me
            </h2>
            <p className="text-lg text-muted leading-relaxed">
              I&apos;m a Computer Engineering graduate from PENS with a passion
              for software development and technology. My interests include
              web development, computer vision, and embedded systems.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              I gained hands-on industry experience during my internship at PT
              PLN (Persero), where I developed a vehicle and human detection
              system using Python, OpenCV, and YOLOv8.
            </p>
            <div className="pt-8 flex flex-wrap gap-4">
              <span className="px-5 py-2 font-mono text-xs font-bold uppercase tracking-widest text-accent border border-accent/20 rounded-full bg-accent/5">
                Indonesia · Surabaya
              </span>
              <span className="px-5 py-2 font-mono text-xs font-bold uppercase tracking-widest text-muted border border-border rounded-full bg-surface">
                Open to work
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
