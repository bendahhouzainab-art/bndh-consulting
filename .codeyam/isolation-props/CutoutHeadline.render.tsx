"use client";
import "../../app/women.css";
import Component from "../../app/components/women/CutoutHeadline";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";
import type { ComponentProps } from "react";

// CutoutHeadline is styled through its real ancestors, so the frame reproduces them.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "min(100vw, 480px)", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <div className="tball"><Component {...props} /></div>
    </div>
  );
}
