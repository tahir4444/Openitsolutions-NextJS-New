"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/seo";

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="faq-list">
      {FAQ_ITEMS.map((item, idx) => {
        const isActive = openIdx === idx;
        return (
          <div key={item.question} className={`faq-item${isActive ? " active" : ""}`}>
            <div
              className="faq-header"
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              onClick={() => setOpenIdx(isActive ? null : idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpenIdx(isActive ? null : idx);
                }
              }}
            >
              <span className="faq-question">{item.question}</span>
              <svg
                className="faq-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
            <div
              className="faq-body"
              style={{ maxHeight: isActive ? "400px" : undefined }}
            >
              <div className="faq-content">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
