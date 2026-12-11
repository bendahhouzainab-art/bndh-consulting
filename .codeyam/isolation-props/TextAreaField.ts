import type Component from "../../app/components/home/TextAreaField";
import type { ComponentProps } from "react";
import { QUESTIONS_MAX_LENGTH } from "../../app/components/home/booking";

// onChange is supplied by the render sidecar, which holds the text in state.
export type Props = Omit<ComponentProps<typeof Component>, "onChange">;

const base = {
  name: "questions",
  label: "What do you most want to ask?",
  maxLength: QUESTIONS_MAX_LENGTH,
  placeholder: "e.g. How much scholarship could I realistically get?",
};

export const scenarios: Record<string, Props> = {
  Empty: { ...base, value: "" },
  Filled: {
    ...base,
    value:
      "How much scholarship could I realistically get at an NCAA Division I school, and should I take the SAT again?",
  },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
