"use client";
import "../../app/home.css";
import { useState } from "react";
import Component from "../../app/components/home/ResourceTabList";
import type { ComponentProps } from "react";

// Holds the selection so a click in a scenario's interactions really changes the selected tab,
// inside the landing page's .bndh .wrap container.
export default function Render(props: ComponentProps<typeof Component>) {
  const [selected, setSelected] = useState(props.selected);
  return (
    <div style={{ width: "min(100vw, 1240px)" }} className="bndh"><div className="wrap" style={{ paddingTop: 8, paddingBottom: 8 }}>
      <Component {...props} selected={selected} onSelect={setSelected} />
    </div></div>
  );
}
