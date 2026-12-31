"use client";
import Component from "../../app/components/home/PrivacyPage";
import type { ComponentProps } from "react";

// A full page: it brings its own styles and fills the window.
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}>
      <Component {...props} />
    </div>
  );
}
