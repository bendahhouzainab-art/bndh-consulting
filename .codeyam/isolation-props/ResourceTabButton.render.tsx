"use client";
import "../../app/home.css";
import Component from "../../app/components/home/ResourceTabButton";
import type { ComponentProps } from "react";

// A tab is styled through its real .bndh .tabs tablist ancestor.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div className="bndh" style={{ padding: 16 }}><div className="tabs" role="tablist" aria-label="Resource type" style={{ margin: 0 }}>
      <Component {...props} />
    </div></div>
  );
}
