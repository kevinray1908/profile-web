"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What device and software do you use?",
    a: "I develop on a Windows PC using VS Code, Docker, and Git. For computer vision work I use Python with YOLOv8, OpenCV, and PyTorch. Design work is done in Figma.",
  },
  {
    q: "What projects are you most proud of?",
    a: "My PCB solder defect detection system (final project) — reaching about 0.90 mAP@0.5 in real time. Also the vehicle & visitor detection system I built during my internship at PT PLN.",
  },
  {
    q: "Are you open to freelance or collaboration?",
    a: "Yes! Open to new opportunities, collabs, and side projects — especially anything involving computer vision or web/app development. Reach me via email.",
  },
  {
    q: "When did you start programming?",
    a: "Seriously during my first year of Computer Engineering at PENS, starting with Python and C++, then moving into computer vision and web development.",
  },
  {
    q: "Do you work alone or with a team?",
    a: "Both. I enjoy solo deep-dives on research, but I thrive in teams — especially when collaborating with supervisors, as I did at PT PLN and my student association.",
  },
  {
    q: "What are you currently learning or working on?",
    a: "Currently diving deeper into deep learning and embedded systems, and exploring how to ship computer vision models into real-world products.",
  },
  {
    q: "How do you manage your time?",
    a: "Strong time management from juggling classes, internships, and organizational work. I plan tasks by priority and stay focused with a consistent routine.",
  },
];

export default function FaqContent() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className="overflow-hidden rounded-lg border border-chrome/10 bg-white/70"
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
            >
              <span className="font-mono text-sm font-semibold text-chrome">
                {item.q}
              </span>
              <span
                className={`text-accent transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <p className="px-4 pb-3 text-sm leading-relaxed text-chrome/70">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}