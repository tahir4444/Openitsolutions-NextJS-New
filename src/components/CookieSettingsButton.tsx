"use client";

import type { CSSProperties } from "react";
import { OPEN_COOKIE_SETTINGS_EVENT } from "./CookieConsent";

export default function CookieSettingsButton({
  label = "Cookie Settings",
  className,
  style,
}: {
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
      style={
        className
          ? style
          : {
              background: "transparent",
              border: "none",
              padding: 0,
              color: "inherit",
              font: "inherit",
              cursor: "pointer",
              ...style,
            }
      }
    >
      {label}
    </button>
  );
}
