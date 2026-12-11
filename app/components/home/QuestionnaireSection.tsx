import ChoicePills from './ChoicePills';
import TextAreaField from './TextAreaField';
import TextField from './TextField';
import {
  BUDGET_OPTIONS,
  GOAL_OPTIONS,
  MENTOR_LENGTH_OPTIONS,
  QUESTIONS_MAX_LENGTH,
  type BookingFieldSetter,
  type BookingRequest,
} from './booking';

/** "Before we meet" — the pre-meeting questionnaire inside the booking form. */
export default function QuestionnaireSection({
  form,
  onField,
}: {
  form: BookingRequest;
  onField: BookingFieldSetter;
}) {
  const bind = (field: keyof BookingRequest) => ({
    name: field,
    value: form[field],
    onChange: (v: string) => onField(field, v),
  });

  return (
    <div className="questionnaire" role="group" aria-labelledby="before-we-meet">
      <h3 id="before-we-meet">Before we meet</h3>
      <p className="q-sub">A few questions so your expert knows your situation before the call.</p>

      <h4>Sport and level</h4>
      <TextField {...bind('sport')} label="Main sport" placeholder="e.g. Tennis" />
      <div className="q-pair">
        <TextField {...bind('yearsPlaying')} label="Years playing" inputMode="numeric" placeholder="e.g. 8" />
        <TextField {...bind('currentLevel')} label="Level or ranking" placeholder="e.g. ITF 450" />
      </div>
      <TextField
        {...bind('recentResults')}
        label="Recent results"
        optional
        placeholder="e.g. Semi-final, national U18"
      />

      <h4>School and grades</h4>
      <div className="q-pair">
        <TextField {...bind('schoolYear')} label="School year" placeholder="e.g. 11th grade" />
        <TextField
          {...bind('graduationYear')}
          label="Graduation year"
          inputMode="numeric"
          placeholder="e.g. 2027"
        />
      </div>
      <TextField {...bind('grades')} label="Grades (GPA or average)" placeholder="e.g. 3.6 GPA or 15/20" />
      <TextField {...bind('testScores')} label="TOEFL / SAT scores" optional placeholder="e.g. TOEFL 95" />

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
    </div>
  );
}
