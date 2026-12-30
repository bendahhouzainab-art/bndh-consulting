"use client";
import "../../app/women.css";
import Component from "../../app/components/women/GuidePoint";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";
import type { ComponentProps } from "react";

// GuidePoint is styled through its real ancestors, so the frame reproduces them.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "min(100vw, 900px)", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <div className="guide" style={{ padding: 32 }}><Component {...props} /></div>
    </div>
  );
}
