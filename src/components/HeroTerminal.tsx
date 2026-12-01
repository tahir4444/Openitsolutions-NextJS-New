"use client";

import { useEffect, useState } from "react";

const TERMINAL_LINES = [
  { text: "openitsolutions deploy --env=enterprise --scalable", type: "cmd" as const },
  { text: "✔ Core microservices initialized in 18ms", type: "log" as const },
  { text: "✔ iOS & Android Swift/Flutter pipelines linked", type: "log" as const },
  { text: "✔ Cloud POS thermal printer & barcode daemon: ONLINE", type: "log" as const },
  { text: "✔ Headless E-Commerce & Stripe checkout: 100% HEALTHY", type: "log" as const },
  { text: "Ready for traffic. 99.99% uptime active.", type: "highlight" as const },
];

export default function HeroTerminal() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount >= TERMINAL_LINES.length) return;
    const delay = visibleCount === 0 ? 800 : visibleCount === 1 ? 1200 : 700;
    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, delay);
    return () => clearTimeout(timer);
  }, [visibleCount]);

  return (
    <div className="terminal-body" id="terminalOutput">
      {TERMINAL_LINES.slice(0, visibleCount).map((item, idx) => (
        <div key={idx} className="terminal-line">
          {item.type === "cmd" ? (
            <>
              <span className="terminal-prompt">$</span>{" "}
              <span className="terminal-text">{item.text}</span>
            </>
          ) : item.type === "highlight" ? (
            <span className="terminal-highlight">🚀 {item.text}</span>
          ) : (
            <span className="terminal-text" style={{ color: "#94a3b8" }}>
              {item.text}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
