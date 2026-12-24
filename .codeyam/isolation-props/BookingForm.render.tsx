"use client";
import "../../app/home.css";
import { useState } from "react";
import Component from "../../app/components/home/BookingForm";
import type { BookingFieldSetter } from "../../app/components/home/booking";
import useQuestionnaireGate from "../../app/components/home/useQuestionnaireGate";
import type { Props } from "./BookingForm";

// The form is styled under .bndh .panel, so the frame reproduces the booking panel.
export default function Render(props: Props) {
  const [form, setForm] = useState(props.form);
  const { guard, ...gate } = useQuestionnaireGate(form);
  const onField: BookingFieldSetter = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  return (
    <div className="bndh">
      <div className="panel" style={{ width: "min(100vw, 344px)" }}>
        <Component
          form={form}
          onField={onField}
          gate={gate}
          status={props.status}
          onSubmit={(event) => {
            event.preventDefault();
            guard();
          }}
        />
      </div>
    </div>
  );
}
