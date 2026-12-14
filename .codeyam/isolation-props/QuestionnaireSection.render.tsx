"use client";
import "../../app/home.css";
import { useState } from "react";
import Component from "../../app/components/home/QuestionnaireSection";
import { isQuestionnaireComplete, type BookingFieldSetter } from "../../app/components/home/booking";
import type { Props } from "./QuestionnaireSection";

// The questionnaire renders inside the booking panel's .book-form, so the frame reproduces it.
export default function Render(props: Props) {
  const [form, setForm] = useState(props.form);
  const onField: BookingFieldSetter = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  return (
    <div className="bndh">
      <div className="panel" style={{ width: "min(100vw, 344px)" }}>
        <form className="book-form" style={{ marginTop: 0 }}>
          <Component
            form={form}
            onField={onField}
            defaultOpen={props.defaultOpen}
            nudge={props.nudge}
            complete={isQuestionnaireComplete(form)}
          />
        </form>
      </div>
    </div>
  );
}
