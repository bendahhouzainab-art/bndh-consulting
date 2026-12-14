import { emptyBookingRequest, type BookingRequest } from "../../app/components/home/booking";

// onField is supplied by the render sidecar, which holds the form in state.
export type Props = { form: BookingRequest };

export const scenarios: Record<string, Props> = {
  Empty: { form: emptyBookingRequest() },
  Filled: {
    form: {
      ...emptyBookingRequest(),
      schoolYear: "11th grade",
      graduationYear: "2027",
      grades: "3.6 GPA",
      // testScores is left blank: the scenario types it, proving the fields respond.
    },
  },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
