"use client";
import "../../app/home.css";
import { useState } from "react";
import Component from "../../app/components/home/TextAreaField";
import type { Props } from "./TextAreaField";

// The answer box is styled under .bndh .book-form inside the booking panel, so the frame reproduces it.
export default function Render(props: Props) {
  const [value, setValue] = useState(props.value);
  return (
    <div className="bndh">
      <div className="panel" style={{ width: "min(100vw, 344px)" }}>
        <form className="book-form" style={{ marginTop: 0 }}>
          <Component {...props} value={value} onChange={setValue} />
        </form>
      </div>
    </div>
  );
}
