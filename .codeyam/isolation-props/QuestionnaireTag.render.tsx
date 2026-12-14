"use client";
import "../../app/home.css";
import Component from "../../app/components/home/QuestionnaireTag";
import type { Props } from "./QuestionnaireTag";

// The tag is styled under the booking panel's .questionnaire, so the frame reproduces it.
export default function Render(props: Props) {
  return (
    <div className="bndh">
      <div className="panel" style={{ width: "min(100vw, 344px)" }}>
        <div className="questionnaire">
          <span className="q-toggle-title">
            <Component {...props} />
          </span>
        </div>
      </div>
    </div>
  );
}
