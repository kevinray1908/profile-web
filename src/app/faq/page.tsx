"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What device and software do you use?",
    a: "I develop on a Windows PC using VS Code, Docker, and Git. For computer vision I use Python with YOLOv8, OpenCV, and PyTorch. Design work is done in Figma.",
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

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <main className="page-enter flex-1 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tighter text-foreground mb-4">
            frequently asked
          </h2>
          <p className="text-muted">Common questions about my work.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-border bg-surface group"
              >
                <button
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-3 px-6 py-5 text-left"
                >
                  <span className="font-mono text-sm font-bold text-foreground">
                    {item.q}
                  </span>
                  <svg
                    className={`w-4 h-4 text-accent transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  id={`faq-answer-${i}`}
                  aria-hidden={!isOpen}
                  className={`faq-answer ${isOpen ? "is-open" : ""}`}
                >
                  <div className="faq-answer__inner">
                    <p className="px-6 pb-5 text-sm text-muted leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
