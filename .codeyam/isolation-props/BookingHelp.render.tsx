"use client";
import "../../app/home.css";
import Component from "../../app/components/home/BookingHelp";
import type { ComponentProps } from "react";

// The help line is styled under .bndh .panel, so the frame reproduces the booking panel.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div className="bndh">
      <div className="panel" style={{ width: "min(100vw, 344px)" }}>
        <Component {...props} />
      </div>
    </div>
  );
}
