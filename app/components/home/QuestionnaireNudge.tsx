/** The alert shown when someone tries to book before finishing the questionnaire. */
export default function QuestionnaireNudge() {
  return (
    <p className="q-nudge" role="alert">
      Please complete “Get to Know the Athlete” before booking your consultation.
    </p>
  );
}
