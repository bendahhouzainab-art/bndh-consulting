"use client";
import "../../app/women.css";
import Component from "../../app/components/women/Handwritten";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";

// Handwritten is styled through its real ancestors, so the frame reproduces them.
export default function Render() {
  return (
    <div style={{ width: "min(100vw, 640px)", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <div className="w hero" style={{ gridTemplateColumns: "1fr", padding: 32 }}><Component /></div>
    </div>
  );
}
