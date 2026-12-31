import Link from "next/link";

export default function Home() {
  return (
    <main className="page-enter relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
      <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter text-foreground mb-5 leading-[0.95]">
        hi, i&apos;m <span className="text-accent">kevin</span>
      </h1>

      <p className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-foreground mb-8 tracking-tight leading-tight">
        web &amp; app developer
      </p>

      <p className="font-mono text-base sm:text-lg lg:text-xl font-medium tracking-normal text-muted mb-10 w-full max-w-2xl mx-auto leading-relaxed">
        I build web apps, computer vision systems, and embedded tools.
        Based in Surabaya, open to work.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          href="/links"
          className="flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-mono font-bold text-sm uppercase tracking-widest rounded-full hover:bg-accent-hover transition-colors shadow-lg"
        >
          let&apos;s work together
        </Link>
        <Link
          href="/projects"
          className="flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground font-mono font-bold text-sm uppercase tracking-widest rounded-full hover:bg-surface-2 transition-colors"
        >
          view my work
        </Link>
      </div>
    </main>
  );
}
