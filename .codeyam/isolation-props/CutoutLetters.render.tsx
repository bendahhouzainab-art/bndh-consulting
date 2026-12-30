"use client";
import "../../app/women.css";
import Component from "../../app/components/women/CutoutLetters";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";
import type { ComponentProps } from "react";

// CutoutLetters is styled through its real ancestors, so the frame reproduces them.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "min(100vw, 640px)", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <div className="tball" style={{ aspectRatio: "3", maxWidth: "none" }}><div className="cut" style={{ fontSize: 110 }}><span><Component {...props} /></span></div></div>
    </div>
  );
}
