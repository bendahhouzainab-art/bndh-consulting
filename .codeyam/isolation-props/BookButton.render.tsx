"use client";
import "../../app/home.css";
import Component from "../../app/components/home/BookButton";
import type { Props } from "./BookButton";

// The button is styled under the booking panel's .book-form, so the frame reproduces it.
export default function Render(props: Props) {
  return (
    <div className="bndh">
      <div className="panel" style={{ width: "min(100vw, 344px)" }}>
        <form className="book-form" style={{ marginTop: 0 }} onSubmit={(e) => e.preventDefault()}>
          <Component {...props} />
        </form>
      </div>
    </div>
  );
}
