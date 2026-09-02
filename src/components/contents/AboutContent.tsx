import Image from "next/image";

export default function AboutContent() {
  return (
    <div className="flex h-full flex-col">
      <div className="shrink-0 pb-4">
        <div className="flex items-center gap-5">
          <div className="shrink-0">
            <Image
              src="/avatar.webp"
              alt="Kevin"
              width={512}
              height={512}
              className="rounded-full object-cover w-28 h-28 sm:w-36 sm:h-36 transition-transform duration-300 hover:scale-105"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-accent">Kevin Rayhan Suxmono</h2>
            <p className="text-sm text-chrome/70">Web Developer &amp; App Developer</p>
            <p className="text-sm text-chrome/70">
              Computer Engineering Graduate from{" "}
              <a
                href="https://www.pens.ac.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline decoration-accent/30 transition-colors hover:decoration-accent"
              >
                Politeknik Elektronika Negeri Surabaya
              </a>
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-chrome/80">
          Computer Engineering graduate from PENS with strong interest in
          Software Engineering, AI, Computer Vision, Embedded Systems,
          and Networking. Passionate about solving real-world problems
          through technology.
        </p>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto pt-4">
        <div>
          <h3 className="mb-2 font-mono text-sm font-semibold uppercase tracking-wide text-accent">
            What I Do
          </h3>
          <ul className="space-y-1 text-sm text-chrome/80">
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Web &amp; App Development</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Computer Vision &amp; Deep Learning (YOLOv8)</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Embedded Systems</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>UI/UX Design</span>
            </li>
          </ul>
        </div>

        <p className="text-sm text-chrome/70">
          Interested in working with me? Send me an email at{" "}
          <a
            href="mailto:kevinray1908@gmail.com"
            className="text-accent underline decoration-accent/30 transition-colors hover:decoration-accent"
          >
            kevinray1908@gmail.com
          </a>
        </p>

        <div>
          <h3 className="mb-2 font-mono text-sm font-semibold uppercase tracking-wide text-accent">
            Education
          </h3>
          <div className="space-y-2 text-sm text-chrome/80">
            <div>
              <p className="font-medium">Bachelor of Applied Computer Engineering</p>
              <p className="text-chrome/60">PENS (3.65/4.00) — Aug 2022 - Jul 2026</p>
            </div>
            <div>
              <p className="font-medium">Senior High School</p>
              <p className="text-chrome/60">SMA Negeri 2 Surabaya — Jul 2019 - May 2022</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-2 font-mono text-sm font-semibold uppercase tracking-wide text-accent">
            Work Experience
          </h3>
          <div className="text-sm text-chrome/80">
            <p className="font-medium">Software Engineer Intern — PT PLN (Persero)</p>
            <p className="text-chrome/60">Jan 2025 - Jun 2025</p>
            <p className="mt-1 text-chrome/70">
              Developed vehicle &amp; human detection application using computer vision.
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-2 font-mono text-sm font-semibold uppercase tracking-wide text-accent">
            Other Interests
          </h3>
          <ul className="space-y-1 text-sm text-chrome/80">
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Computer Vision research</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Deep Learning</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Gaming</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Esport enthusiast</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-2 font-mono text-sm font-semibold uppercase tracking-wide text-accent">
            Language Proficiency
          </h3>
          <ul className="space-y-1 text-sm text-chrome/80">
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Bahasa Indonesia — native</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>English — TOEFL ITP 517 (L:530, S&amp;W:500, R:520)</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
