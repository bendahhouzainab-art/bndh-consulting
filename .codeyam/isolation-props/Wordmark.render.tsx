"use client";
import "../../app/women.css";
import Component from "../../app/components/women/Wordmark";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";

// Wordmark is styled through its real ancestors, so the frame reproduces them.
export default function Render() {
  return (
    <div style={{ width: "min(100vw, 160px)", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <div style={{ padding: 24 }}><Component /></div>
    </div>
  );
}
