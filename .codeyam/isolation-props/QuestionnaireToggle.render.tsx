"use client";
import "../../app/home.css";
import { useState } from "react";
import Component from "../../app/components/home/QuestionnaireToggle";
import type { Props } from "./QuestionnaireToggle";

// The toggle renders inside the booking panel's .questionnaire; the frame holds its open state.
export default function Render(props: Props) {
  const [open, setOpen] = useState(props.open);
  return (
    <div className="bndh">
      <div className="panel" style={{ width: "min(100vw, 344px)" }}>
        <form className="book-form" style={{ marginTop: 0 }}>
          <div className="questionnaire">
            <Component {...props} open={open} onToggle={() => setOpen(!open)} />
          </div>
        </form>
      </div>
    </div>
  );
}
