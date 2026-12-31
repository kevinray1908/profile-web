import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faInstagram,
  faGoogle,
} from "@fortawesome/free-brands-svg-icons";

const links = [
  {
    name: "GitHub",
    href: "https://github.com/kevinray1908",
    icon: faGithub,
    color: "#2A1E17",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/kevinrayhans/",
    icon: faLinkedin,
    color: "#2A1E17",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/kevinrayhans/",
    icon: faInstagram,
    color: "#2A1E17",
  },
  {
    name: "Gmail",
    href: "mailto:kevinray1908@gmail.com",
    icon: faGoogle,
    color: "#2A1E17",
  },
];

export default function LinksPage() {
  return (
    <main className="page-enter flex-1 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tighter text-foreground mb-4">
            let&apos;s connect
          </h2>
          <p className="text-muted">Catch me on the internet.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-8 rounded-[2rem] border border-border bg-white text-center hover:border-accent hover:bg-accent/5 hover:text-accent transition-all"
            >
              <FontAwesomeIcon
                icon={link.icon}
                size="lg"
                style={{ color: link.color }}
                className="group-hover:scale-110 transition-transform"
              />
              <span className="font-mono text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                {link.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
