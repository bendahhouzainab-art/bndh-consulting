"use client";
import "../../app/home.css";
import Component from "../../app/components/home/MobileMenu";
import type { ComponentProps } from "react";

// MobileMenu only shows when the hero story column is narrow (container query on .story),
// so the isolation frame reproduces a phone-width .bndh > .story > header.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div className="bndh">
      <div className="story" style={{ width: "min(100vw, 390px)", minHeight: 360 }}>
        <header>
          <span className="brand">BNDH Consulting</span>
          <Component {...props} />
        </header>
      </div>
    </div>
  );
}
