import { emptyBookingRequest, type BookingRequest } from "../../app/components/home/booking";

// onField is supplied by the render sidecar, which holds the form in state and
// derives `complete` from it live, so filling the last answer flips the tag.
export type Props = { form: BookingRequest; defaultOpen?: boolean; nudge?: boolean };

export const scenarios: Record<string, Props> = {
  Collapsed: { form: emptyBookingRequest() },
  Empty: { form: emptyBookingRequest(), defaultOpen: true },
  Nudge: { form: emptyBookingRequest(), defaultOpen: true, nudge: true },
  Filled: {
    defaultOpen: true,
    form: {
      ...emptyBookingRequest(),
      sport: "Tennis",
      yearsPlaying: "9",
      currentLevel: "ITF 450",
      recentResults: "Semi-final, national U18",
      schoolYear: "11th grade",
      graduationYear: "2027",
      grades: "3.6 GPA",
      testScores: "TOEFL 95",
      goal: "College scholarship",
      timeline: "Fall 2027",
      // mentorLength is left blank: the scenario clicks it, proving the pills respond.
      budget: "$10k–$30k",
      questions: "How much scholarship could I realistically get at a Division I school?",
    },
  },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
