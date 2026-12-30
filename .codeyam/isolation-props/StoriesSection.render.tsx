"use client";
import "../../app/women.css";
import Component from "../../app/components/women/StoriesSection";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";
import type { ComponentProps } from "react";

// StoriesSection is styled through its real ancestors, so the frame reproduces them.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <Component {...props} />
    </div>
  );
}
