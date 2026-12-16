"use client";
import "../../app/home.css";
import Component from "../../app/components/home/ResourcePanel";
import type { ComponentProps } from "react";

// The card grid is styled under .bndh, inside the landing page's .wrap container.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "min(100vw, 1240px)" }} className="bndh"><div className="wrap" style={{ paddingTop: 24, paddingBottom: 24 }}>
      <Component {...props} />
    </div></div>
  );
}
