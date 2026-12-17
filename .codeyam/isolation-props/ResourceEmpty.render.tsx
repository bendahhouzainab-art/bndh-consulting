"use client";
import "../../app/home.css";
import Component from "../../app/components/home/ResourceEmpty";

// The message spans the .res-grid card grid, inside the landing page's .wrap container.
export default function Render() {
  return (
    <div style={{ width: "min(100vw, 1240px)" }} className="bndh"><div className="wrap" style={{ paddingTop: 24, paddingBottom: 24 }}>
      <div className="res-grid">
        <Component />
      </div>
    </div></div>
  );
}
