"use client";
import "../../app/women.css";
import Component from "../../app/components/women/GuidePage";
import type { ComponentProps } from "react";

// GuidePage is styled through its real ancestors, so the frame reproduces them.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}>
      <Component {...props} />
    </div>
  );
}
