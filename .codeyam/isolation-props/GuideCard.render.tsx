"use client";
import "../../app/women.css";
import Component from "../../app/components/women/GuideCard";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";
import type { ComponentProps } from "react";

// GuideCard is styled through its real ancestors, so the frame reproduces them.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "min(100vw, 360px)", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <ul className="res" style={{ gridTemplateColumns: "1fr", margin: 0, padding: 24 }}><Component {...props} /></ul>
    </div>
  );
}
