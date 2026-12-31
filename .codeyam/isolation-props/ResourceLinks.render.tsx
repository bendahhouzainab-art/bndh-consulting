"use client";
import "../../app/women.css";
import Component from "../../app/components/women/ResourceLinks";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";
import type { ComponentProps } from "react";

// ResourceLinks is styled through its real ancestors, so the frame reproduces them.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "min(100vw, 430px)", minHeight: 0, padding: 32 }} className={`hwi ${WOMEN_FONTS}`}>
      <Component {...props} />
    </div>
  );
}
