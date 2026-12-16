/** The topic pill at the foot of a resource card, e.g. "Recruiting". */
export default function ResourceTag({ label }: { label: string }) {
  return <span className="tag">{label}</span>;
}
