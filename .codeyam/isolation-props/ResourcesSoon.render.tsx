"use client";
import "../../app/women.css";
import Component from "../../app/components/women/ResourcesSoon";
import { WOMEN_FONTS } from "../../app/components/women/womenFonts";
import type { ComponentProps } from "react";

// ResourcesSoon is styled through its real ancestors, so the frame reproduces them.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw", minHeight: 0, paddingBottom: 60 }} className={`hwi ${WOMEN_FONTS}`}>
      <Component {...props} />
    </div>
  );
}
