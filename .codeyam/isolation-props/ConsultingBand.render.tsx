"use client";
import "../../app/women.css";
import Component from "../../app/components/women/ConsultingBand";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";

// ConsultingBand is styled through its real ancestors, so the frame reproduces them.
export default function Render() {
  return (
    <div style={{ width: "100vw", minHeight: 0 }} className={`hwi ${WOMEN_FONTS}`}>
      <Component />
    </div>
  );
}
