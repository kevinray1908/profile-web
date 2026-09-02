"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faInstagram,
  faGoogle,
  type IconDefinition,
} from "@fortawesome/free-brands-svg-icons";

type LinkItem = {
  name: string;
  // handle: string;
  href: string;
  icon: IconDefinition;
  color: string;
};

const links: LinkItem[] = [
  {
    name: "GitHub",
    // handle: "@kevinray1908",
    href: "https://github.com/kevinray1908",
    icon: faGithub,
    color: "#181717",
  },
  {
    name: "LinkedIn",
    // handle: "kevinrayhans",
    href: "https://www.linkedin.com/in/kevinrayhans/",
    icon: faLinkedin,
    color: "#0A66C2",
  },
  {
    name: "Instagram",
    // handle: "@kevinrayhans",
    href: "https://www.instagram.com/kevinrayhans/",
    icon: faInstagram,
    color: "#E4405F",
  },
  {
    name: "Gmail",
    // handle: "kevinray1908@gmail.com",
    href: "mailto:kevinray1908@gmail.com",
    icon: faGoogle,
    color: "#DB4437",
  },
];

export default function LinksContent() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-chrome/70">
        Catch me on the internet, let&apos;s connect!
      </p>
      <div className="grid grid-cols-2 gap-3">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target={link.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg border border-chrome/10 bg-white/70 p-3 text-chrome transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
          >
            <FontAwesomeIcon icon={link.icon} size="lg" style={{ color: link.color }} />
            <span className="flex flex-col">
              <span className="font-mono text-sm font-semibold">{link.name}</span>
              {/* <span className="text-xs text-chrome/60">{link.handle}</span> */}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}