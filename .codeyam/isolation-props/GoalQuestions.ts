import { emptyBookingRequest, type BookingRequest } from "../../app/components/home/booking";

// onField is supplied by the render sidecar, which holds the form in state.
export type Props = { form: BookingRequest };

export const scenarios: Record<string, Props> = {
  Empty: { form: emptyBookingRequest() },
  Filled: {
    form: {
      ...emptyBookingRequest(),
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
