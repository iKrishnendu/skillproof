"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Do recruiters need to sign up to view profiles?",
    a: "No. SkillProof profiles are public by default and accessible via a single shareable link.",
  },
  {
    q: "What kind of projects should I add?",
    a: "Add real-world projects that demonstrate engineering depth—backend APIs, full-stack systems, or production-style applications.",
  },
  {
    q: "Can I explain backend decisions and trade-offs?",
    a: "Yes. SkillProof highlights architecture choices, API design, database decisions, and performance considerations.",
  },
  {
    q: "How is SkillProof different from a traditional portfolio?",
    a: "Traditional portfolios focus on output. SkillProof focuses on proof—code, APIs, and reasoning.",
  },
  {
    q: "Is SkillProof mobile-friendly for recruiters?",
    a: "Yes. Profiles are optimized for mobile devices so recruiters can review your work easily.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y">
      {FAQS.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={index} className="py-6">
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between text-left text-lg font-medium"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 mt-4"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-base leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
