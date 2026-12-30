"use client";
import "../../app/home.css";
import Component from "../../app/components/home/WomenStrip";

// WomenStrip is styled through its real ancestors, so the frame reproduces them.
export default function Render() {
  return (
    <div style={{ width: "100vw" }} className="bndh">
      <Component />
    </div>
  );
}
