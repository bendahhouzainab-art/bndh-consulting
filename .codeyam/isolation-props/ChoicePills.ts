import type Component from "../../app/components/home/ChoicePills";
import type { ComponentProps } from "react";
import {
  BUDGET_OPTIONS,
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
} from "../../app/components/home/booking";

// onChange is supplied by the render sidecar, which holds the choice in state.
export type Props = Omit<ComponentProps<typeof Component>, "onChange">;

// Real pill groups from the booking form.
export const scenarios: Record<string, Props> = {
  "Two Choices": { name: "level", legend: "Going to", options: LEVEL_OPTIONS, value: "College" },
  Stacked: {
    name: "goal",
    legend: "What are you aiming for?",
    options: GOAL_OPTIONS,
    value: "",
    stacked: true,
  },
  "Budget Picked": { name: "budget", legend: "Rough yearly budget", options: BUDGET_OPTIONS, value: "" },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
