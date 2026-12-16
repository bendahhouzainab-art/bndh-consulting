"use client";
import "../../app/home.css";
import Component from "../../app/components/home/ResourceTag";
import type { ComponentProps } from "react";

// The tag pill is styled through its .bndh .res card ancestor.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ padding: 16 }} className="bndh"><div className="res" style={{ padding: 16 }}>
      <Component {...props} />
    </div></div>
  );
}
