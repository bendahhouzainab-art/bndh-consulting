import { emptyBookingRequest, type BookingRequest } from "../../app/components/home/booking";
import type { SendStatus } from "../../app/components/home/useBookingSubmit";

// The render sidecar holds the form in state and runs the real questionnaire gate.
export type Props = { form: BookingRequest; status: SendStatus };

const FILLED: BookingRequest = {
  ...emptyBookingRequest(),
  fullName: "Amina Benali",
  email: "amina@example.com",
  phone: "+212 600 000 000",
  country: "Morocco",
  level: "College",
  mentoring: "Yes",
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
  mentorLength: "Until I reach my goal",
  budget: "$10k–$30k",
  questions: "How much scholarship could I realistically get at a Division I school?",
};

export const scenarios: Record<string, Props> = {
  // mentorLength is left blank: the scenario answers it, which unlocks the button.
  "Last Answer Unlocks": { form: { ...FILLED, mentorLength: "" }, status: "idle" },
  Sending: { form: FILLED, status: "sending" },
  Failed: { form: FILLED, status: "failed" },
};

// Width comes from the render sidecar's booking-panel frame.
export const captureWidth: number | undefined = undefined;
