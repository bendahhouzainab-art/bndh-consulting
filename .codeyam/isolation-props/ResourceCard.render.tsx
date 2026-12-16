"use client";
import "../../app/home.css";
import Component from "../../app/components/home/ResourceCard";
import type { ComponentProps } from "react";

// One card in one column of the desktop 3-column .res-grid (≈ 380px), under .bndh.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "min(100vw, 412px)", padding: 16 }} className="bndh"><div className="res-grid" style={{ gridTemplateColumns: "1fr" }}>
      <Component {...props} />
    </div></div>
  );
}
