"use client";
import "../../app/home.css";
import Component from "../../app/components/home/PrivacyTopic";
import type { ComponentProps } from "react";

// Styled under .bndh .privacy, so the frame reproduces the privacy page's text column.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div className="bndh">
      <div className="privacy" style={{ width: "min(100vw, 680px)", padding: "0 0 36px" }}>
        <Component {...props} />
      </div>
    </div>
  );
}
