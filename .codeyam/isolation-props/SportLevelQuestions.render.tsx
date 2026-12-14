"use client";
import "../../app/home.css";
import { useState } from "react";
import Component from "../../app/components/home/SportLevelQuestions";
import type { BookingFieldSetter } from "../../app/components/home/booking";
import type { Props } from "./SportLevelQuestions";

// The group renders inside the open questionnaire body, so the frame reproduces it.
export default function Render(props: Props) {
  const [form, setForm] = useState(props.form);
  const onField: BookingFieldSetter = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  return (
    <div className="bndh">
      <div className="panel" style={{ width: "min(100vw, 344px)" }}>
        <form className="book-form" style={{ marginTop: 0 }}>
          <div className="questionnaire">
            <div className="q-body">
              <Component form={form} onField={onField} />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
