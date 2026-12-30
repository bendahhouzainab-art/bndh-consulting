"use client";
import "../../app/women.css";
import Component from "../../app/components/women/WomenHome";

// WomenHome is styled through its real ancestors, so the frame reproduces them.
export default function Render() {
  return (
    <div style={{ width: "100vw" }}>
      <Component />
    </div>
  );
}
