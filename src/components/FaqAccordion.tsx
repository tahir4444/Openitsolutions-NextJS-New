"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does it take to build an MVP web, mobile, or POS application?",
    answer:
      "A production-ready Startup MVP typically takes 4 to 6 weeks using our agile sprint framework. Larger multi-location POS deployments or complex enterprise marketplaces generally range between 8 and 14 weeks with bi-weekly live staging releases.",
  },
  {
    question: "Do we own 100% of the source code and intellectual property?",
    answer:
      "Yes, unconditionally. Every client receives full repository ownership (GitHub/GitLab), intellectual property rights, cloud accounts, and clean architectural documentation with zero vendor lock-in or recurring licensing fees.",
  },
  {
    question: "How does offline mode work when the store loses internet connection?",
    answer:
      "We employ a localized SQLite transaction queue right inside the POS terminal. When your internet goes down, cashiers can continue scanning, issuing cash receipts, and printing tickets without hesitation. The moment Wi-Fi or LAN reconnects, the system background-syncs all offline ledger records to the central cloud ERP with full cryptographic idempotency so no orders are ever duplicated or lost.",
  },
  {
    question: "Do you assist with Google Play Store & Apple App Store submission?",
    answer:
      "Yes, end-to-end. We configure developer credentials, bundle identifiers, provisioning profiles, privacy policy compliance, app screenshots, and in-app purchase setups, handling the entire review process until your app is live and publicly downloadable.",
  },
  {
    question: "What post-launch warranty and SLA support do you provide?",
    answer:
      "Every delivered project includes a complimentary 60-day bug warranty. For ongoing production environments, we provide comprehensive SLA maintenance plans covering 24/7 server monitoring, OS security patches, database backups, and dedicated engineer response within 1 hour.",
  },
];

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
