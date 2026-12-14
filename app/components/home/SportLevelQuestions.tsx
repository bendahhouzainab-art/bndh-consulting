import TextField from './TextField';
import { bindBookingField, type BookingFieldSetter, type BookingRequest } from './booking';

/** "Sport and level" questions: main sport, years playing, level, recent results. */
export default function SportLevelQuestions({ form, onField }: { form: BookingRequest; onField: BookingFieldSetter }) {
  const bind = (field: keyof BookingRequest) => bindBookingField(form, onField, field);
  return (
    <>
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
    </>
  );
}
