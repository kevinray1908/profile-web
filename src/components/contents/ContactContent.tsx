export default function ContactContent() {
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <span className="text-5xl">📧</span>
      <h2 className="font-display text-2xl font-bold text-chrome">
        How can you reach me?
      </h2>
      <p className="max-w-xs text-sm leading-relaxed text-chrome/75">
        I&apos;m always open to new opportunities, collabs, or just saying hi!
        Drop me an email. I usually respond within 24 hours.
      </p>
      <a
        href="mailto:kevinray1908@gmail.com"
        className="rounded-full border border-accent/30 bg-accent/10 px-5 py-2 font-mono text-sm font-medium tracking-wide text-accent outline-none transition-all hover:-translate-y-0.5 hover:bg-accent/20 hover:shadow-[0_0_0_3px_rgba(219,43,57,0.2)]"
      >
        kevinray1908@gmail.com
      </a>
      <p className="text-xs text-chrome/50">
        Based in Surabaya. Usually online.
      </p>
    </div>
  );
}