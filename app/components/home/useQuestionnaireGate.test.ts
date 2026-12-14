import { beforeEach, describe, expect, it, vi } from 'vitest';
import { emptyBookingRequest, REQUIRED_QUESTIONNAIRE_FIELDS, type BookingRequest } from './booking';

// No DOM test env in this repo: replace useState / useRef with plain recorders so the
// hook's real decision logic runs and every state change is observable.
const setters: Record<string, ReturnType<typeof vi.fn>> = {};
let stateIndex = 0;
const toggle = { scrollIntoView: vi.fn(), focus: vi.fn() };
vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useState: (initial: unknown) => {
    const key = ['open', 'nudge'][stateIndex++ % 2];
    return [initial, setters[key]];
  },
  useRef: () => ({ current: toggle }),
}));

const { default: useQuestionnaireGate } = await import('./useQuestionnaireGate');

function filledForm(): BookingRequest {
  const form = emptyBookingRequest();
  for (const field of REQUIRED_QUESTIONNAIRE_FIELDS) form[field] = 'answer';
  return form;
}

describe('useQuestionnaireGate', () => {
  beforeEach(() => {
    stateIndex = 0;
    setters.open = vi.fn();
    setters.nudge = vi.fn();
    toggle.scrollIntoView.mockClear();
    toggle.focus.mockClear();
  });

  // The questionnaire starts closed with no nudge showing.
  it('starts closed without a nudge', () => {
    const gate = useQuestionnaireGate(emptyBookingRequest());
    expect(gate.open).toBe(false);
    expect(gate.nudge).toBe(false);
  });

  // Completion is reported from the form answers.
  it('reports completion from the form', () => {
    expect(useQuestionnaireGate(emptyBookingRequest()).complete).toBe(false);
    stateIndex = 0;
    expect(useQuestionnaireGate(filledForm()).complete).toBe(true);
  });

  // Booking an incomplete form is refused and the questionnaire is opened with the nudge.
  it('blocks booking and opens the questionnaire when incomplete', () => {
    const gate = useQuestionnaireGate(emptyBookingRequest());
    expect(gate.guard()).toBe(false);
    expect(setters.open).toHaveBeenCalledWith(true);
    expect(setters.nudge).toHaveBeenCalledWith(true);
  });

  // The visitor is taken to the questionnaire toggle so they see what is missing.
  it('scrolls to and focuses the toggle when incomplete', () => {
    useQuestionnaireGate(emptyBookingRequest()).guard();
    expect(toggle.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
    expect(toggle.focus).toHaveBeenCalledWith({ preventScroll: true });
  });

  // A complete questionnaire lets booking through without touching any state.
  it('allows booking when complete', () => {
    const gate = useQuestionnaireGate(filledForm());
    expect(gate.guard()).toBe(true);
    expect(setters.open).not.toHaveBeenCalled();
    expect(setters.nudge).not.toHaveBeenCalled();
    expect(toggle.focus).not.toHaveBeenCalled();
  });
});
