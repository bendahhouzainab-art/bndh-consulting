import type Component from "../../app/components/home/TextField";
import type { ComponentProps } from "react";

// onChange is supplied by the render sidecar, which holds the value in state.
export type Props = Omit<ComponentProps<typeof Component>, "onChange">;

// Real questionnaire fields from the booking form.
export const scenarios: Record<string, Props> = {
  Default: { name: "sport", label: "Main sport", value: "", placeholder: "e.g. Tennis" },
  Filled: { name: "currentLevel", label: "Level or ranking", value: "ITF 450", placeholder: "e.g. ITF 450" },
  Optional: {
    name: "recentResults",
    label: "Recent results",
    value: "",
    optional: true,
    placeholder: "e.g. Semi-final, national U18",
  },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
