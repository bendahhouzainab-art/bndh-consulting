/** The small pill beside the questionnaire title: "Required" until done, then "Complete ✓". */
export default function QuestionnaireTag({ complete }: { complete: boolean }) {
  return complete ? (
    <small className="q-tag q-tag-done">Complete ✓</small>
  ) : (
    <small className="q-tag">Required</small>
  );
}
