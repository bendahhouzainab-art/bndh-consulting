import { emptyBookingRequest, type BookingRequest } from "../../app/components/home/booking";

// onField is supplied by the render sidecar, which holds the form in state.
export type Props = { form: BookingRequest };

export const scenarios: Record<string, Props> = {
  Empty: { form: emptyBookingRequest() },
  Filled: {
    form: {
      ...emptyBookingRequest(),
      fullName: "Amina Benali",
      email: "amina@example.com",
      phone: "+212 600 000 000",
      country: "Morocco",
      level: "College",
      mentoring: "Yes",
    },
  },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
