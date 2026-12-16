"use client";
import "../../app/home.css";
import Component from "../../app/components/home/VideoThumb";
import type { ComponentProps } from "react";

// The thumbnail is styled through its .bndh .res card ancestor (one column of the desktop grid).
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "min(100vw, 412px)", padding: 16 }} className="bndh"><div className="res">
      <Component {...props} />
    </div></div>
  );
}
