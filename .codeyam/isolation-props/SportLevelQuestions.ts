import { emptyBookingRequest, type BookingRequest } from "../../app/components/home/booking";

// onField is supplied by the render sidecar, which holds the form in state.
export type Props = { form: BookingRequest };

export const scenarios: Record<string, Props> = {
  Empty: { form: emptyBookingRequest() },
  Filled: {
    form: {
      ...emptyBookingRequest(),
      sport: "Tennis",
      yearsPlaying: "9",
      currentLevel: "ITF 450",
      // recentResults is left blank: the scenario types it, proving the fields respond.
    },
  },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
