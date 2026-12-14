import ChoicePills from './ChoicePills';
import TextAreaField from './TextAreaField';
import TextField from './TextField';
import {
  BUDGET_OPTIONS,
  GOAL_OPTIONS,
  MENTOR_LENGTH_OPTIONS,
  QUESTIONS_MAX_LENGTH,
  bindBookingField,
  type BookingFieldSetter,
  type BookingRequest,
} from './booking';

/** "Goals" questions: aim, start date, mentor length, budget, and what they most want to ask. */
export default function GoalQuestions({ form, onField }: { form: BookingRequest; onField: BookingFieldSetter }) {
  const bind = (field: keyof BookingRequest) => bindBookingField(form, onField, field);
  return (
    <>
      <h4>Goals</h4>
      <ChoicePills {...bind('goal')} legend="What are you aiming for?" options={GOAL_OPTIONS} stacked />
      <TextField {...bind('timeline')} label="When do you want to start?" placeholder="e.g. Fall 2027" />
      <ChoicePills
        {...bind('mentorLength')}
        legend="How long would you work with a mentor?"
        options={MENTOR_LENGTH_OPTIONS}
        stacked
      />
      <ChoicePills {...bind('budget')} legend="Rough yearly budget" options={BUDGET_OPTIONS} />

      <TextAreaField
        {...bind('questions')}
        label="What do you most want to ask?"
        maxLength={QUESTIONS_MAX_LENGTH}
        placeholder="e.g. How much scholarship could I realistically get?"
      />
    </>
  );
}
