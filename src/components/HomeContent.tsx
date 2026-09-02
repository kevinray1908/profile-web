"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLink,
  faFolderOpen,
  faCircleQuestion,
  faEnvelope,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";

import type { WindowId } from "./Window";

const navItems: { id: WindowId; label: string; icon: IconDefinition }[] = [
  { id: "about", label: "about", icon: faUser },
  { id: "links", label: "links", icon: faLink },
  { id: "work", label: "work", icon: faFolderOpen },
  { id: "faq", label: "faq", icon: faCircleQuestion },
  { id: "contact", label: "contact", icon: faEnvelope },
];

export default function HomeContent({
  onOpen,
}: {
  onOpen: (id: WindowId) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-12 text-center">
      <div className="flex flex-col gap-3">
        <h1 className="text-5xl tracking-tight text-chrome sm:text-6xl">
          hi! <span className="font-bold text-accent">i&apos;m kevin</span>
        </h1>
        <p className="font-mono text-base tracking-widest text-chrome/60">
          web &amp; app developer
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 sm:gap-10">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onOpen(item.id)}
            className="group flex flex-col items-center gap-2 transition-transform hover:-translate-y-1"
            aria-label={item.label}
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-chrome/10 bg-white text-3xl text-accent shadow-sm transition-all group-hover:border-accent/30 group-hover:shadow-md sm:h-24 sm:w-24">
              <FontAwesomeIcon
                icon={item.icon}
                className="transition-transform group-hover:scale-110"
              />
            </div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-chrome/70">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      </div>
  );
}