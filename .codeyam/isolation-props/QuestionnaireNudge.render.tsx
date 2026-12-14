"use client";
import "../../app/home.css";
import Component from "../../app/components/home/QuestionnaireNudge";

// The nudge is styled under the booking panel's .questionnaire, so the frame reproduces it.
export default function Render() {
  return (
    <div className="bndh">
      <div className="panel" style={{ width: "min(100vw, 344px)" }}>
        <div className="questionnaire">
          <Component />
        </div>
      </div>
    </div>
  );
}
