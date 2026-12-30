"use client";
import "../../app/women.css";
import Component from "../../app/components/women/EpisodeList";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";
import type { ComponentProps } from "react";

// EpisodeList is styled through its real ancestors, so the frame reproduces them.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "min(100vw, 560px)", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <div className="band" style={{ margin: 0, padding: 32 }}><div className="pod" style={{ display: "block", padding: 0 }}><Component {...props} /></div></div>
    </div>
  );
}
