import TextField from './TextField';
import { bindBookingField, type BookingFieldSetter, type BookingRequest } from './booking';

/** "School and grades" questions: school year, graduation year, grades, test scores. */
export default function SchoolQuestions({ form, onField }: { form: BookingRequest; onField: BookingFieldSetter }) {
  const bind = (field: keyof BookingRequest) => bindBookingField(form, onField, field);
  return (
    <>
      <h4>School and grades</h4>
      <div className="q-pair">
        <TextField {...bind('schoolYear')} label="School year" placeholder="e.g. 11th grade" />
        <TextField {...bind('graduationYear')} label="Graduation year" inputMode="numeric" placeholder="e.g. 2027" />
      </div>
      <TextField {...bind('grades')} label="Grades (GPA or average)" placeholder="e.g. 3.6 GPA or 15/20" />
      <TextField {...bind('testScores')} label="TOEFL / SAT scores" optional placeholder="e.g. TOEFL 95" />
    </>
  );
}
