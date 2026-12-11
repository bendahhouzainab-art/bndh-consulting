"use client";
import "../../app/home.css";
import Component from "../../app/components/home/NavLinkList";
import type { ComponentProps } from "react";

// NavLinkList renders bare anchors; its styling comes from the header's <nav>
// inside the navy hero story column, so the frame reproduces .bndh > .story > header > nav.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div className="bndh">
      <div className="story" style={{ width: "min(100vw, 1040px)", minHeight: 120 }}>
        <header>
          <nav aria-label="Main">
            <Component {...props} />
          </nav>
        </header>
      </div>
    </div>
  );
}
