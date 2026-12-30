"use client";
import "../../app/women.css";
import Component from "../../app/components/women/PodcastSoon";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";

// PodcastSoon is styled through its real ancestors, so the frame reproduces them.
export default function Render() {
  return (
    <div style={{ width: "min(100vw, 560px)", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <div className="band" style={{ margin: 0, padding: 32 }}><div className="pod" style={{ display: "block", padding: 0 }}><Component /></div></div>
    </div>
  );
}
